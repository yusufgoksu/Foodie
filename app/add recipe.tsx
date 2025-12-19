import { Link, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

export default function AddRecipe() {
  const params = useLocalSearchParams<any>();

  const [name, setName] = useState(params.name || "");
  const [ingredients, setIngredients] = useState(params.ingredients || "");
  const [instructions, setInstructions] = useState(params.instructions || "");

  const saveRecipe = () => {
    alert("Recipe saved (demo)");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>➕ Add / Edit Recipe</Text>

      <TextInput
        placeholder="Recipe name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Ingredients (comma separated)"
        value={ingredients}
        onChangeText={setIngredients}
        style={styles.input}
      />

      <TextInput
        placeholder="Instructions"
        value={instructions}
        onChangeText={setInstructions}
        style={[styles.input, { height: 100 }]}
        multiline
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveRecipe}>
        <Text style={{ color: "white" }}>💾 Save Recipe</Text>
      </TouchableOpacity>

      <Link href="/myfood" style={styles.back}>← Back</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  saveBtn: {
    backgroundColor: "blue",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  back: { marginTop: 20, color: "blue" },
});
