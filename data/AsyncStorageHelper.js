import AsyncStorage from "@react-native-async-storage/async-storage";

const RECIPES_KEY = "my_recipes";

export const saveRecipes = async (recipes) => {
  try {
    await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
  } catch (error) {
    console.error("Error saving recipes:", error);
  }
};

export const getRecipes = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(RECIPES_KEY);
    return jsonValue ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};


export const addRecipe = async (recipe) => {
  try {
    const recipes = await getRecipes();
    const newRecipe = { id: Date.now().toString(), ...recipe };
    const updatedRecipes = [...recipes, newRecipe];
    await saveRecipes(updatedRecipes);
    return updatedRecipes;
  } catch (error) {
    console.error("Error adding recipe:", error);
  }
};

export const updateRecipe = async (updatedRecipe) => {
  try {
    const recipes = await getRecipes();
    const updatedRecipes = recipes.map((r) =>
      r.id === updatedRecipe.id ? updatedRecipe : r
    );
    await saveRecipes(updatedRecipes);
    return updatedRecipes;
  } catch (error) {
    console.error("Error updating recipe:", error);
  }
};


export const deleteRecipe = async (id) => {
  try {
    const recipes = await getRecipes();
    const updatedRecipes = recipes.filter((r) => r.id !== id);
    await saveRecipes(updatedRecipes);
    return updatedRecipes;
  } catch (error) {
    console.error("Error deleting recipe:", error);
  }
};
