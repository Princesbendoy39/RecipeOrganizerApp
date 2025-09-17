import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { addRecipe } from "../data/AsyncStorageHelper";

export default function AddRecipeScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  const handleSave = async () => {  // ✅ fixed arrow function
    if (!title.trim()) return;
    const newRecipe = {
      id: Date.now(),
      title,
      ingredients,
      instructions,
    };
    await addRecipe(newRecipe);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Recipe Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Ingredients"
        value={ingredients}
        onChangeText={setIngredients}
        style={styles.input}
        multiline
      />
      <TextInput
        placeholder="Instructions"
        value={instructions}
        onChangeText={setInstructions}
        style={styles.input}
        multiline
      />
      <Button title="Save Recipe" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 6,
  },
});
