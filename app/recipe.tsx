import { Link, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function Recipe() {
  const params = useLocalSearchParams<any>();

  const ingredients = Array.isArray(params.ingredients)
    ? params.ingredients
    : params.ingredients?.split(",");

  const instructions = Array.isArray(params.instructions)
    ? params.instructions
    : params.instructions?.split(",");

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{params.name}</Text>

      <Text style={styles.meta}>
        Prep: {params.prepTime} • Servings: {params.servings}
      </Text>
      <Text style={styles.meta}>
        Calories: {params.calories} • Difficulty: {params.difficulty}
      </Text>

      <Text style={styles.section}>Ingredients</Text>
      {ingredients?.map((i: string, idx: number) => (
        <Text key={idx}>• {i}</Text>
      ))}

      <Text style={styles.section}>Instructions</Text>
      {instructions?.map((i: string, idx: number) => (
        <Text key={idx}>{idx + 1}. {i}</Text>
      ))}

      <Link href="/" style={styles.back}>← Back</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 8 },
  meta: { color: "#555", marginBottom: 6 },
  section: { marginTop: 16, fontSize: 18, fontWeight: "600" },
  back: { marginTop: 20, fontSize: 16, color: "blue" },
});
