import { Link } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MyFood() {
  const [myRecipes, setMyRecipes] = useState<any[]>([]);

  const deleteRecipe = (id: string) => {
    setMyRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🍳 My Recipes</Text>

      <Link href={{ pathname: "/add recipe" }} asChild>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={{ color: "white" }}>➕ Add New Recipe</Text>
        </TouchableOpacity>
      </Link>

      {myRecipes.length === 0 && (
        <Text>No recipes added yet.</Text>
      )}

      {myRecipes.map((r) => (
        <View key={r.id} style={styles.card}>
          <Text style={styles.cardTitle}>{r.name}</Text>

          <View style={styles.row}>
            <Link href={{ pathname: "/add recipe", params: r }} asChild>
              <TouchableOpacity>
                <Text style={styles.link}>Edit</Text>
              </TouchableOpacity>
            </Link>

            <TouchableOpacity onPress={() => deleteRecipe(r.id)}>
              <Text style={[styles.link, { color: "red" }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <Link href="/" style={styles.back}>← Back</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 16 },
  addBtn: {
    backgroundColor: "green",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fafafa",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 18, fontWeight: "600" },
  row: { flexDirection: "row", gap: 20, marginTop: 8 },
  link: { color: "blue" },
  back: { marginTop: 20, color: "blue" },
});
