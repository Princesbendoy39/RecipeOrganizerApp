import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";
import { updateRecipe, deleteRecipe } from "../data/AsyncStorageHelper";

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;
  const [title, setTitle] = useState(recipe.title);
  const [ingredients, setIngredients] = useState(recipe.ingredients);
  const [instructions, setInstructions] = useState(recipe.instructions);
  const [isEditMode, setIsEditMode] = useState(false);

  const handleUpdate = async () => {
    const updatedRecipe = { ...recipe, title, ingredients, instructions };
    await updateRecipe(updatedRecipe);
    setIsEditMode(false);
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert("Delete Recipe", 
      "Are you sure you want to delete this recipe?",
       [
      { text: "Cancel",
        style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteRecipe(recipe.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const handleCancel = () => {
    setTitle(recipe.title);
    setIngredients(recipe.ingredients);
    setInstructions(recipe.instructions);
    setIsEditMode(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recipe Details</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={isEditMode ? handleCancel : () => setIsEditMode(true)}
        >
          <Text
            style={[styles.editButtonText, isEditMode && styles.cancelText]}
          >
            {isEditMode ? "Cancel" : "Edit"}
          </Text>
        </TouchableOpacity>
      </View>

    
      <View style={styles.section}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          style={[styles.input, !isEditMode && styles.readOnlyInput]}
          placeholder="Recipe Title"
          editable={isEditMode}
          selectTextOnFocus={isEditMode}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Ingredients</Text>
        <TextInput
          value={ingredients}
          onChangeText={setIngredients}
          style={[
            styles.input,
            styles.multilineInput,
            !isEditMode && styles.readOnlyInput,
          ]}
          multiline
          placeholder="List your ingredients here..."
          textAlignVertical="top"
          editable={isEditMode}
          selectTextOnFocus={isEditMode}
        />
      </View>


      <View style={styles.section}>
        <Text style={styles.label}>Instructions</Text>
        <TextInput
          value={instructions}
          onChangeText={setInstructions}
          style={[
            styles.input,
            styles.multilineInput,
            !isEditMode && styles.readOnlyInput,
          ]}
          multiline
          placeholder="Add cooking instructions here..."
          textAlignVertical="top"
          editable={isEditMode}
          selectTextOnFocus={isEditMode}
        />
      </View>
      
      {isEditMode && (
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title="Save Changes" onPress={handleUpdate} color="#28a745" />
          </View>
          <View style={styles.button}>
            <Button title="Delete Recipe" onPress={handleDelete} color="#dc3545" />
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#e9ecef",
  },
  editButtonText: {
    color: "#007bff",
    fontWeight: "600",
    fontSize: 16,
  },
  cancelText: {
    color: "#dc3545",
  },
  section: {
    backgroundColor: "#ffffff",
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#495057",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ced4da",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#ffffff",
    color: "#212529",
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  readOnlyInput: {
    backgroundColor: "#f4f4f4",
    color: "#888",
  },
  buttonContainer: {
    padding: 16,
    gap: 12,
  },
  button: {
    marginVertical: 4,
  },
});
