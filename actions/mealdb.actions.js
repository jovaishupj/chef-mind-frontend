"use server";

const Meal_Db_Base =
  "https://www.themealdb.com/api/json/v1/1";

export async function getRecipeOfTheDay() {
  try {
    const recipe = await fetch(
      `${Meal_Db_Base}/random.php`,
      {
        next: { revalidate: 86400 },
      }
    );

    if (!recipe.ok) {
      throw new Error(
        "Failed to get Recipe Of The Day"
      );
    }

    const data = await recipe.json();

    return {
      success: true,
      recipe: data.meals[0],
    };

  } catch (error) {
    console.error(
      "Error fetching recipe of the day:",
      error
    );

    throw new Error(
      error.message || "Failed to load recipe"
    );
  }
}

export async function getCategories() {
  try {
    const recipe = await fetch(
      `${Meal_Db_Base}/list.php?c=list`,
      {
        next: { revalidate: 604800 },
      }
    );

    if (!recipe.ok) {
      throw new Error(
        "Failed to get categories"
      );
    }

    const data = await recipe.json();

    return {
      success: true,
      categories: data.meals || [],
    };

  } catch (error) {
    console.error(
      "Failed to get categories:",
      error
    );

    throw new Error(
      error.message || "Failed to get categories"
    );
  }
}

export async function getAreas() {
  try {
    const recipe = await fetch(
      `${Meal_Db_Base}/list.php?a=list`,
      {
        next: { revalidate: 604800 },
      }
    );

    if (!recipe.ok) {
      throw new Error(
        "Failed to get areas"
      );
    }

    const data = await recipe.json();

    return {
      success: true,
      areas: data.meals || [],
    };

  } catch (error) {
    console.error(
      "Failed to get areas:",
      error
    );

    throw new Error(
      error.message || "Failed to get areas"
    );
  }
}

export async function getMealsByCategory(category) {
  try {
    const response = await fetch(
      `${Meal_Db_Base}/filter.php?c=${category}`,
      {
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      throw new Error(
        "Failed to fetch meals"
      );
    }

    const data = await response.json();

    return {
      success: true,
      meals: data.meals || [],
      category,
    };

  } catch (error) {
    console.error(
      "Error fetching meals by category:",
      error
    );

    throw new Error(
      error.message ||
        "Error fetching meals by category"
    );
  }
}

export async function getMealsByArea(area) {
  try {
    const response = await fetch(
      `${Meal_Db_Base}/filter.php?a=${area}`,
      {
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      throw new Error(
        "Error fetching meals by area"
      );
    }

    const data = await response.json();
      console.log(data);

    return {
      success: true,
      meals: data.meals || [],
      area,
    };

  } catch (error) {
    console.error(
      "Error fetching meals by area:",
      error
    );

    throw new Error(
      error.message ||
        "Error fetching meals by area"
    );
  }
}