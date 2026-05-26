"use server";

import OpenAI from "openai";

import { checkUser } from "@/lib/checkUser";

import {
  freePantryScans,
  proTierLimit,
} from "@/lib/arcjet";

import { request } from "@arcjet/next";

const STRAPI_URL =
  process.env.STRAPI_API_URL || "http://localhost:1337";

const STRAPI_API_TOKEN =
  process.env.STRAPI_API_TOKEN;

// OPENAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ==============================
// GET PANTRY ITEMS
// ==============================
export async function getPantryItems() {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const response = await fetch(
      `${STRAPI_URL}/api/pantry-items?filters[owner][id][$eq]=${user.id}&sort=createdAt:desc`,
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
        "Failed fetching pantry items"
      );
    }

    const data = await response.json();

    return {
      success: true,
      items: data.data || [],
    };

  } catch (error) {

    console.error(
      "❌ Error fetching pantry items:",
      error
    );

    throw new Error(
      error.message ||
      "Failed loading pantry"
    );
  }
}

// ==============================
// ADD PANTRY ITEM MANUALLY
// ==============================
export async function addPantryItemManually(
  formData
) {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    const name =
      formData.get("name");

    const quantity =
      formData.get("quantity");

    const category =
      formData.get("category");

    if (!name || !quantity) {

      throw new Error(
        "Name and quantity required"
      );
    }

    const response = await fetch(
      `${STRAPI_URL}/api/pantry-items`,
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
            name,
            quantity,
            category:
              category || "Other",
            owner: user.id,
          },
        }),
      }
    );

    if (!response.ok) {

      throw new Error(
        "Failed adding pantry item"
      );
    }

    const data =
      await response.json();

    return {
      success: true,
      item: data.data,
      message:
        "Pantry item added!",
    };

  } catch (error) {

    console.error(
      "❌ Error adding pantry item:",
      error
    );

    throw new Error(
      error.message ||
      "Failed adding pantry item"
    );
  }
}

// ==============================
// DELETE PANTRY ITEM
// ==============================
export async function deletePantryItem(
  itemId
) {

  try {

    const user = await checkUser();

    if (!user) {
      throw new Error(
        "User not authenticated"
      );
    }

    if (!itemId) {

      throw new Error(
        "Item ID required"
      );
    }

    const response = await fetch(
      `${STRAPI_URL}/api/pantry-items/${itemId}`,
      {
        method: "DELETE",

        headers: {
          Authorization:
            `Bearer ${STRAPI_API_TOKEN}`,
        },
      }
    );

    if (!response.ok) {

      throw new Error(
        "Failed deleting pantry item"
      );
    }

    return {
      success: true,
      message:
        "Pantry item removed",
    };

  } catch (error) {

    console.error(
      "❌ Error deleting pantry item:",
      error
    );

    throw new Error(
      error.message ||
      "Failed deleting pantry item"
    );
  }
}

// ==============================
// SCAN PANTRY IMAGE
// ==============================
export async function scanPantryImage(
  formData
) {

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
        : freePantryScans;

    const req = await request();

    const decision =
      await arcjetClient.protect(req, {
        userId: user.clerkId,
        requested: 1,
      });

    if (decision.isDenied()) {

      if (
        decision.reason.isRateLimit()
      ) {

        throw new Error(
          isPro
            ? "Monthly scan limit reached"
            : "Upgrade to Pro for more pantry scans!"
        );
      }

      throw new Error(
        "Request blocked"
      );
    }

    // IMAGE
    const imageFile =
      formData.get("image");

    if (!imageFile) {

      throw new Error(
        "No image uploaded"
      );
    }

    // CONVERT IMAGE
    const bytes =
      await imageFile.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const base64Image =
      buffer.toString("base64");

    // PROMPT
    const prompt = `
You are a pantry and grocery recognition AI.

Analyze this pantry/fridge image.

Return ONLY valid JSON array.

[
  {
    "name": "Tomato",
    "quantity": "4 pieces",
    "category": "Vegetable",
    "confidence": 0.95
  }
]

Rules:
- Detect ONLY food ingredients
- Ignore utensils
- Ignore containers
- Max 20 items
- No markdown
- No explanation
`;

    // OPENAI VISION
    const response =
      await openai.chat.completions.create({

        model: "gpt-4.1-mini",

        messages: [
          {
            role: "user",

            content: [
              {
                type: "text",
                text: prompt,
              },

              {
                type: "image_url",

                image_url: {
                  url: `data:${imageFile.type};base64,${base64Image}`,
                },
              },
            ],
          },
        ],

        temperature: 0.2,
      });

    const text =
      response.choices[0]
        ?.message?.content;

    console.log(text);

    let ingredients;

    try {

      const cleanText = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      ingredients =
        JSON.parse(cleanText);

    } catch (parseError) {

      console.error(
        "❌ Failed parsing OpenAI response:",
        text
      );

      throw new Error(
        "Failed parsing AI response"
      );
    }

    if (
      !Array.isArray(ingredients) ||
      ingredients.length === 0
    ) {

      throw new Error(
        "No ingredients detected"
      );
    }

    return {
      success: true,

      ingredients:
        ingredients.slice(0, 20),

      scansLimit:
        isPro
          ? "unlimited"
          : 10,

      message:
        `Found ${ingredients.length} ingredients!`,
    };

  } catch (error) {

    console.error(
      "❌ Error scanning pantry:",
      error
    );

    throw new Error(
      error.message ||
      "Failed scanning pantry"
    );
  }
}

// ==============================
// SAVE SCANNED ITEMS
// ==============================
export async function saveToPantry(
  ingredients
) {

  try {

    const user = await checkUser();

    if (!user) {

      throw new Error(
        "User not authenticated"
      );
    }

    if (
      !ingredients ||
      ingredients.length === 0
    ) {

      throw new Error(
        "No ingredients provided"
      );
    }

    const savedItems = [];

    for (const ingredient of ingredients) {

      const response = await fetch(
        `${STRAPI_URL}/api/pantry-items`,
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
              name:
                ingredient.name,

              quantity:
                ingredient.quantity,

              category:
                ingredient.category ||
                "Other",

              owner: user.id,
            },
          }),
        }
      );

      if (response.ok) {

        const data =
          await response.json();

        savedItems.push(
          data.data
        );
      }
    }

    return {
      success: true,

      savedItems,

      count:
        savedItems.length,

      message:
        `${savedItems.length} pantry items saved!`,
    };

  } catch (error) {

    console.error(
      "❌ Error saving pantry items:",
      error
    );

    throw new Error(
      error.message ||
      "Failed saving pantry items"
    );
  }
}

// Update pantry item
export async function updatePantryItem(formData) {
  try {
    const user = await checkUser();
    if (!user) {
      throw new Error("User not authenticated");
    }

    const itemId = formData.get("itemId");
    const name = formData.get("name");
    const quantity = formData.get("quantity");

    const response = await fetch(`${STRAPI_URL}/api/pantry-items/${itemId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        data: {
          name,
          quantity,
        },
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update item");
    }

    const data = await response.json();

    return {
      success: true,
      item: data.data,
      message: "Item updated successfully",
    };
  } catch (error) {
    console.error("Error updating item:", error);
    throw new Error(error.message || "Failed to update item");
  }
}