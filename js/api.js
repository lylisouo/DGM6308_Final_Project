// api.js
// Citation: dummyjson.com — https://dummyjson.com/docs/recipes

import { MenuItem } from "./MenuItem.js";


const CUISINE_EMOJI = {
  Italian:   "🍕",
  Asian:     "🥢",
  American:  "🍔",
  Mexican:   "🌮",
  Indian:    "🍛",
  Japanese:  "🍣",
  Greek:     "🫒",
  Thai:      "🍜",
  Korean:    "🥘",
  Pakistani: "🍲",
  Moroccan:  "🫕",
  Turkish:   "🥙",
};

const DEFAULT_EMOJI = "🍽️";

// Calculating prices
// There is no prices in API so I need to make a fake price
// Function is: Calories * 0.02 + 3, For example: 400 Calories will be 400 * 0.02 +3 = $11.00

function calcPrice(calories) {
  return Math.round((calories * 0.02 + 3) * 100) / 100;
}

// async function can return a promise data from dummyjson, await means to wait until this action finished then go next step

export async function fetchMenu(limit = 30) {

  // Requesting data
  // Selecting the information needed

  const response = await fetch(
    "https://dummyjson.com/recipes?limit=" + limit +
    "&select=name,cuisine,caloriesPerServing,mealType"
  );

  // Checking the request success or failed, error handling for API

  if (!response.ok) {
    throw new Error("Failed to load menu (HTTP " + response.status + ")");
  }

  // Response turn to the format that javascript can understand
  const data = await response.json();

  // Data returned from API has its Mealtype ex.Dinner
  // Categorize by Mealtype, max six dishes in each tytpe.

  const grouped = {};
  const MAX_PER_CATEGORY = 6;

// Group recipes by meal type (e.g., "Breakfast", "Lunch", "Dinner").
// Each category holds up to 6 MenuItem objects.
for (let i = 0; i < data.recipes.length; i++) {
  const recipe = data.recipes[i];

  // Check if mealType exists and has at least one element
  let type = "Other";
  if (recipe.mealType && recipe.mealType.length > 0) {
    type = recipe.mealType[0];
  }

  // First time seeing this category — create an empty array for it
  if (!grouped[type]) {
    grouped[type] = [];
  }

  // Limit each category to 6 items max
  if (grouped[type].length < MAX_PER_CATEGORY) {
    // Look up emoji for this cuisine; if not found, use default
    let emoji = DEFAULT_EMOJI;
    if (CUISINE_EMOJI[recipe.cuisine]) {
      emoji = CUISINE_EMOJI[recipe.cuisine];
    }
    // Create a new MenuItem object with this recipe's data, then add it to the end of this category's array
    grouped[type].push(
      new MenuItem({
        id:    String(recipe.id),
        name:  recipe.name,
        price: calcPrice(recipe.caloriesPerServing),
        emoji: emoji,
      })
    );
  }
}

// Convert the grouped object into an array
const result = [];
const keys = Object.keys(grouped);

// Sort categories alphabetically (A → Z)
keys.sort();

for (let i = 0; i < keys.length; i++) {
  const key = keys[i];
  result.push({
    id:    key.toLowerCase(),
    name:  key,
    items: grouped[key],
  });
}

return result;
}