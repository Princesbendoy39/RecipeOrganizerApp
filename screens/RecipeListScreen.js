import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  Button,
  StyleSheet,
  TextInput,
  Text,
} from "react-native";
import RecipeItem from "../components/RecipeItem";
import { getRecipes } from "../data/AsyncStorageHelper";

export default function RecipeListScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      const storedRecipes = await getRecipes();
      setRecipes(storedRecipes);
      setFilteredRecipes(storedRecipes);
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (recipe.ingredients &&
            recipe.ingredients
              .toLowerCase()
              .includes(searchQuery.toLowerCase())) ||
          (recipe.instructions &&
            recipe.instructions
              .toLowerCase()
              .includes(searchQuery.toLowerCase()))
      );
      setFilteredRecipes(filtered);
    }
  }, [searchQuery, recipes]);

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search recipes, ingredients, or instructions..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <Button title="Clear" onPress={clearSearch} />
        )}
      </View>

      {filteredRecipes.length === 0 && searchQuery.length > 0 && (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>
            No recipes found for "{searchQuery}"
          </Text>
        </View>
      )}

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RecipeItem
            recipe={item}
            onPress={() =>
              navigation.navigate("RecipeDetail", { recipe: item })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
      />
      
      <View style={styles.addButtonContainer}>
        <Button
          title="Add Recipe"
          onPress={() => navigation.navigate("AddRecipe")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#f8f9fa",
    fontSize: 16,
    marginRight: 10,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  noResultsText: {
    fontSize: 16,
    color: "#6c757d",
    textAlign: "center",
    fontStyle: "italic",
  },
  addButtonContainer: {
    padding: 16,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e9ecef",
  },
});
