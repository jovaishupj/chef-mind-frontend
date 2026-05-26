"use server";

import OpenAI from "openai";

import { checkUser } from "@/lib/checkUser";

import {
  freeMealRecommendations,
  proTierLimit,
} from "@/lib/arcjet";

import { request } from "@arcjet/next";

const STRAPI_URL =
  process.env.STRAPI_API_URL || "http://localhost:1337";

const STRAPI_API_TOKEN =
  process.env.STRAPI_API_TOKEN;

const UNSPLASH_ACCESS_KEY =
  process.env.UNSPLASH_ACCESS_KEY;

// OPENAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Convert Strapi blocks format back to plain string for display
function extractDescriptionText(description) {
  if (!description) return "";
  if (typeof description === "string") return description;
  if (Array.isArray(description)) {
    return description
      .flatMap((block) => block.children || [])
      .filter((child) => child.type === "text")
      .map((child) => child.text)
      .join(" ");
  }
  return "";
}

// Normalize recipe title
function normalizeTitle(title) {
  return title
    .trim()
    .split(" ")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    )
    .join(" ");
}

// Fetch recipe image from Unsplash
export default async function fetchRecipeImage(recipeName) {

  try {

    if (!UNSPLASH_ACCESS_KEY) {
      console.warn(
        "⚠️ UNSPLASH_ACCESS_KEY not set"
      );

      return "";
    }

    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        recipeName
      )}&per_page=1&orientation=landscape`,
      {
        headers: {
          Authorization:
            `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {

      console.error(
        "❌ Unsplash API error:",
        response.statusText
      );

      return "";
    }

    const data = await response.json();

    if (
      data.results &&
      data.results.length > 0
    ) {

      return data.results[0].urls.regular;
    }

    return "";

  } catch (error) {

    console.error(
      "❌ Error fetching Unsplash image:",
      error
    );

    return "";
  }
}

// GET OR GENERATE RECIPE
export async function getOrGenerateRecipe(
  formData
) {

   console.log(formData);

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const recipeName =
      formData.get("recipeName");

    if (!recipeName) {
      throw new Error(
        "Recipe name is required"
      );
    }

    const normalizedTitle =
      normalizeTitle(recipeName);

    console.log(
      "🔍 Searching for recipe:",
      normalizedTitle
    );

    const isPro =
      user.subscriptionTier === "pro";

    // CHECK DATABASE
    const searchResponse = await fetch(
      `${STRAPI_URL}/api/recipes?filters[title][$eqi]=${encodeURIComponent(
        normalizedTitle
      )}&populate=*`,
      {
        headers: {
          Authorization:
            `Bearer ${STRAPI_API_TOKEN}`,
        },

        cache: "no-store",
      }
    );

    if (searchResponse.ok) {

      const searchData =
        await searchResponse.json();

      if (
        searchData.data &&
        searchData.data.length > 0
      ) {

        const recipe =
          searchData.data[0];

        // CHECK IF SAVED
        const savedRecipeResponse =
          await fetch(
            `${STRAPI_URL}/api/saved-recipes?filters[user][id][$eq]=${user.id}&filters[recipe][id][$eq]=${recipe.id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${STRAPI_API_TOKEN}`,
              },

              cache: "no-store",
            }
          );

        let isSaved = false;

        if (savedRecipeResponse.ok) {

          const savedData =
            await savedRecipeResponse.json();

          isSaved =
            savedData.data &&
            savedData.data.length > 0;
        }

        return {
          success: true,
          recipe: {
            ...recipe,
            // normalize schema typo: Strapi field is 'cusine', not 'cuisine'
            cuisine: recipe.cusine,
            // normalize blocks rich-text to plain string for display
            description: extractDescriptionText(recipe.description),
          },
          recipeId: recipe.id,
          isSaved,
          fromDatabase: true,
          isPro,
          message:
            "Recipe loaded from database",
        };
      }
    }

    // OPENAI GENERATION
    console.log(
      "🤖 Generating recipe with OpenAI..."
    );

    const prompt = `
You are a professional chef.

Generate a recipe for:
"${normalizedTitle}"

Return ONLY valid JSON.

{
  "title": "${normalizedTitle}",
  "description": "Brief description",
  "category": "breakfast",
  "cuisine": "indian",
  "prepTime": 20,
  "cookTime": 30,
  "servings": 4,

  "ingredients": [
    {
      "item": "ingredient",
      "amount": "1 cup",
      "category": "Vegetable"
    }
  ],

  "instructions": [
    {
      "step": 1,
      "title": "Prep",
      "instruction": "Cut vegetables",
      "tip": "Use fresh vegetables"
    }
  ],

  "nutrition": {
    "calories": "350",
    "protein": "20g",
    "carbs": "40g",
    "fat": "10g"
  },

  "tips": [
    "Cooking tip"
  ],

  "substitutions": [
    {
      "original": "Milk",
      "alternatives": [
        "Almond milk"
      ]
    }
  ]
}
`;

    const response =
      await openai.chat.completions.create({

        model: "gpt-4.1-mini",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.7,
      });

    const text =
      response.choices[0]
        ?.message?.content;

    let recipeData;

    try {

      const cleanText = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      recipeData =
        JSON.parse(cleanText);
console.log(recipeData);

    } catch (parseError) {

      console.error(
        "❌ Failed parsing OpenAI:",
        text
      );

      throw new Error(
        "Failed to generate recipe"
      );
    }

    recipeData.title =
      normalizedTitle;

    // CATEGORY VALIDATION
    const validCategories = [
      "breakfast",
      "lunch",
      "dinner",
      "snack",
      "dessert",
    ];

    const category =
      validCategories.includes(
        recipeData.category?.toLowerCase()
      )
        ? recipeData.category.toLowerCase()
        : "dinner";

    // CUISINE VALIDATION
    const validCuisines = [
      "italian",
      "chinese",
      "mexican",
      "indian",
      "american",
      "thai",
      "japanese",
      "mediterranean",
      "french",
      "korean",
      "vietnamese",
      "spanish",
      "greek",
      "turkish",
      "moroccan",
      "brazilian",
      "caribbean",
      "middle-eastern",
      "british",
      "german",
      "portuguese",
      "other",
    ];

    const cuisine =
      validCuisines.includes(
        recipeData.cuisine?.toLowerCase()
      )
        ? recipeData.cuisine.toLowerCase()
        : "other";

    // IMAGE
    console.log(
      "🖼️ Fetching image..."
    );

    const imageUrl =
      await fetchRecipeImage(
        normalizedTitle
      );

    // SAVE TO STRAPI
    const strapiRecipeData = {
      data: {
        title: normalizedTitle,

        // Strapi 'description' is a 'blocks' rich-text field, not a plain string
        description: [
          {
            type: "paragraph",
            children: [
              { type: "text", text: recipeData.description || "" },
            ],
          },
        ],

        // Strapi schema has a typo: field is 'cusine' not 'cuisine'
        cusine: cuisine,
        category,

        ingredients:
          recipeData.ingredients,

        instructions:
          recipeData.instructions,

        prepTime:
          Number(recipeData.prepTime),

        cookTime:
          Number(recipeData.cookTime),

        servings:
          Number(recipeData.servings),

        nutrition:
          recipeData.nutrition,

        tips:
          recipeData.tips,

        substitutions:
          recipeData.substitutions,

        imageUrl:
          imageUrl || "",

        isPublic: true,

        author: user.id,
      },
    };
console.log(strapiRecipeData);

    const createRecipeResponse =
      await fetch(
        `${STRAPI_URL}/api/recipes`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },

          body: JSON.stringify(
            strapiRecipeData
          ),
        }
      );

    if (!createRecipeResponse.ok) {

      const errorText =
        await createRecipeResponse.text();

      console.error(
        "❌ Failed saving recipe:",
        errorText
      );

      throw new Error(
        "Failed saving recipe"
      );
    }

    const createdRecipe =
      await createRecipeResponse.json();

    return {
      success: true,

      recipe: {
        ...recipeData,

        title: normalizedTitle,

        category,
        cuisine,

        imageUrl:
          imageUrl || "",
      },

      recipeId:
        createdRecipe.data.id,

      isSaved: false,

      fromDatabase: false,

      recommendationsLimit:
        isPro
          ? "unlimited"
          : 5,

      isPro,

      message:
        "Recipe generated successfully!",
    };

  } catch (error) {

    console.error(
      "❌ Error generating recipe:",
      error
    );

    throw new Error(
      error.message ||
      "Failed to load recipe"
    );
  }
}

// SAVE RECIPE
export async function saveRecipeToCollection(
  formData
) {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const recipeId =
      formData.get("recipeId");

    if (!recipeId) {
      throw new Error(
        "Recipe ID is required"
      );
    }

    const existingResponse =
      await fetch(
        `${STRAPI_URL}/api/saved-recipes?filters[user][id][$eq]=${user.id}&filters[recipe][id][$eq]=${recipeId}`,
        {
          headers: {
            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },

          cache: "no-store",
        }
      );

    if (existingResponse.ok) {

      const existingData =
        await existingResponse.json();

      if (
        existingData.data &&
        existingData.data.length > 0
      ) {

        return {
          success: true,
          alreadySaved: true,
          message:
            "Recipe already saved",
        };
      }
    }

    const saveResponse =
      await fetch(
        `${STRAPI_URL}/api/saved-recipes`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },

          body: JSON.stringify({
            data: {
              user: user.id,
              recipe: recipeId,
              savedAt:
                new Date().toISOString(),
            },
          }),
        }
      );

    if (!saveResponse.ok) {

      throw new Error(
        "Failed to save recipe"
      );
    }

    const savedRecipe =
      await saveResponse.json();

    return {
      success: true,
      alreadySaved: false,
      savedRecipe: savedRecipe.data,
      message:
        "Recipe saved successfully!",
    };

  } catch (error) {

    console.error(
      "❌ Error saving recipe:",
      error
    );

    throw new Error(
      error.message ||
      "Failed to save recipe"
    );
  }
}

// REMOVE RECIPE
export async function removeRecipeFromCollection(
  formData
) {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const recipeId =
      formData.get("recipeId");

    if (!recipeId) {
      throw new Error(
        "Recipe ID is required"
      );
    }

    const searchResponse =
      await fetch(
        `${STRAPI_URL}/api/saved-recipes?filters[user][id][$eq]=${user.id}&filters[recipe][id][$eq]=${recipeId}`,
        {
          headers: {
            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },

          cache: "no-store",
        }
      );

    const searchData =
      await searchResponse.json();

    if (
      !searchData.data ||
      searchData.data.length === 0
    ) {

      return {
        success: true,
        message:
          "Recipe not saved",
      };
    }

    const savedRecipeId =
      searchData.data[0].id;

    const deleteResponse =
      await fetch(
        `${STRAPI_URL}/api/saved-recipes/${savedRecipeId}`,
        {
          method: "DELETE",

          headers: {
            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },
        }
      );

    if (!deleteResponse.ok) {

      throw new Error(
        "Failed removing recipe"
      );
    }

    return {
      success: true,
      message:
        "Recipe removed successfully",
    };

  } catch (error) {

    console.error(
      "❌ Error removing recipe:",
      error
    );

    throw new Error(
      error.message ||
      "Failed removing recipe"
    );
  }
}

// GET RECIPES FROM PANTRY
export async function getRecipesByPantryIngredients() {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const isPro =
      user.subscriptionTier === "pro";

    const arcjetClient =
      isPro
        ? proTierLimit
        : freeMealRecommendations;

    const req = await request();

    const decision =
      await arcjetClient.protect(req, {
        userId: user.clerkId,
        requested: 1,
      });

    if (decision.isDenied()) {

      if (decision.reason.isRateLimit()) {

        throw new Error(
          isPro
            ? "Monthly limit reached"
            : "Upgrade to Pro!"
        );
      }

      throw new Error(
        "Request denied"
      );
    }

    // GET PANTRY ITEMS
    const pantryResponse =
      await fetch(
        `${STRAPI_URL}/api/pantry-items?filters[owner][id][$eq]=${user.id}`,
        {
          headers: {
            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },

          cache: "no-store",
        }
      );

    if (!pantryResponse.ok) {

      throw new Error(
        "Failed fetching pantry"
      );
    }

    const pantryData =
      await pantryResponse.json();

    if (
      !pantryData.data ||
      pantryData.data.length === 0
    ) {

      return {
        success: false,
        message:
          "Your pantry is empty",
      };
    }

    const ingredients =
      pantryData.data
        .map((item) => item.name)
        .join(", ");

    console.log(
      "🥘 Ingredients:",
      ingredients
    );

    const prompt = `
Suggest 5 recipes using:
${ingredients}

Return ONLY valid JSON array.

[
  {
    "title": "Recipe Name",
    "description": "Short description",
    "matchPercentage": 85,
    "missingIngredients": ["salt"],
    "category": "dinner",
    "cuisine": "indian",
    "prepTime": 20,
    "cookTime": 30,
    "servings": 4
  }
]
`;

    const response =
      await openai.chat.completions.create({

        model: "gpt-4.1-mini",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.5,
      });

    const text =
      response.choices[0]
        ?.message?.content;

    let recipeSuggestions;

    try {

      const cleanText = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      recipeSuggestions =
        JSON.parse(cleanText);

    } catch (parseError) {

      console.error(
        "❌ Failed parsing suggestions:",
        text
      );

      throw new Error(
        "Failed generating suggestions"
      );
    }

    return {
      success: true,

      recipes:
        recipeSuggestions,

      ingredientsUsed:
        ingredients,

      recommendationsLimit:
        isPro
          ? "unlimited"
          : 5,

      message:
        `Found ${recipeSuggestions.length} recipes!`,
    };

  } catch (error) {

    console.error(
      "❌ Error getting recipes:",
      error
    );

    throw new Error(
      error.message ||
      "Failed getting recipes"
    );
  }
}

// GET SAVED RECIPES
export async function getSavedRecipes() {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const response =
      await fetch(
        `${STRAPI_URL}/api/saved-recipes?filters[user][id][$eq]=${user.id}&populate[recipe][populate]=*&sort=savedAt:desc`,
        {
          headers: {
            Authorization:
              `Bearer ${STRAPI_API_TOKEN}`,
          },

          cache: "no-store",
        }
      );

    if (!response.ok) {

      throw new Error(
        "Failed fetching saved recipes"
      );
    }

    const data =
      await response.json();

    const recipes = data.data
      .map((savedRecipe) => savedRecipe.recipe)
      .filter(Boolean)
      .map((recipe) => ({
        ...recipe,
        // normalize schema typo: Strapi field is 'cusine', not 'cuisine'
        cuisine: recipe.cusine,
        // normalize Strapi blocks rich-text to plain string
        description: extractDescriptionText(recipe.description),
      }));

    return {
      success: true,
      recipes,
      count: recipes.length,
    };

  } catch (error) {

    console.error(
      "❌ Error loading saved recipes:",
      error
    );

    throw new Error(
      error.message ||
      "Failed loading saved recipes"
    );
  }
}