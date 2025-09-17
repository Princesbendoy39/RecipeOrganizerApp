import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

export default function RecipeItem({ recipe, onPress }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{recipe.title}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Recipe</Text>
          </View>
        </View>

        <Text numberOfLines={2} style={styles.subtitle}>
          {recipe.ingredients}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Tap to view details</Text>
          <Text style={styles.arrow}>→</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    marginVertical: 6,
    marginHorizontal: 16,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#f0f0f0", // ✅ fixed
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
    flex: 1,
    marginRight: 10,
  },
  badge: {
    backgroundColor: "#3498db",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    color: "#ffffff",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: 14,
    color: "#7f8c8d",
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#ecf0f1",
  },
  footerText: {
    fontSize: 12,
    color: "#95a5a6",
    fontStyle: "italic",
  },
  arrow: {
    fontSize: 16,
    color: "#3498db",
    fontWeight: "bold",
  },
});
