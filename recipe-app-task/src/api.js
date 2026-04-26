import axios from 'axios';

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Search recipes by name
export const searchRecipes = async (query) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/search.php?s=${query}`);
    return response.data.meals || [];
  } catch (error) {
    console.error("Error searching recipes:", error);
    return [];
  }
};

// Get recipes by category
export const getRecipesByCategory = async (category) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/filter.php?c=${category}`);
    return response.data.meals || [];
  } catch (error) {
    console.error("Error getting recipes by category:", error);
    return [];
  }
};

// Get recipe details by ID
export const getRecipeById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/lookup.php?i=${id}`);
    return response.data.meals ? response.data.meals[0] : null;
  } catch (error) {
    console.error("Error getting recipe by id:", error);
    return null;
  }
};

// Get all categories
export const getCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/categories.php`);
    return response.data.categories || [];
  } catch (error) {
    console.error("Error getting categories:", error);
    return [];
  }
};

// Get all ingredients
export const getIngredients = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/list.php?i=list`);
    return response.data.meals || [];
  } catch (error) {
    console.error("Error getting ingredients:", error);
    return [];
  }
};

// Get recipes by ingredient
export const getRecipesByIngredient = async (ingredient) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/filter.php?i=${ingredient}`);
        return response.data.meals || [];
    } catch (error) {
        console.error("Error getting recipes by ingredient:", error);
        return [];
    }
};
