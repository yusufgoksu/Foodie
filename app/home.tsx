import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const categories = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Dessert",
  "Vegan",
  "Healthy",
  "Snacks",
  "Seafood",
  "Pasta",
  "Drinks",
];

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🍽️ Foodie</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((c) => (
          <View key={c} style={styles.category}>
            <Text>{c}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Avocado Toast</Text>
        <Text>Easy • 10 min • 250 kcal</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Chicken Pasta</Text>
        <Text>Medium • 25 min • 520 kcal</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 16 },
  category: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 20,
    marginRight: 10,
  },
  card: {
    backgroundColor: "#fafafa",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: "600" },
});
