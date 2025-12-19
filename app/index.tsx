import { Link } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* -------------------- DATA -------------------- */

const recipes = [
  {
    id: "1",
    name: "Avocado Toast",
    prepTime: "10 min",
    servings: 1,
    calories: 250,
    difficulty: "Easy",
    ingredients: ["Bread", "Avocado", "Salt", "Lemon"],
    instructions: ["Toast bread", "Mash avocado", "Spread and season"],
  },
  {
    id: "2",
    name: "Chicken Pasta",
    prepTime: "25 min",
    servings: 2,
    calories: 520,
    difficulty: "Medium",
    ingredients: ["Pasta", "Chicken", "Cream", "Garlic"],
    instructions: ["Boil pasta", "Cook chicken", "Mix with sauce"],
  },
];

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

/* -------------------- SCREEN -------------------- */

export default function Index() {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>🍽️ Foodie</Text>

      {/* My Food link */}
      <Link href="/myfood" asChild>
        <TouchableOpacity style={styles.myFoodBtn}>
          <Text style={styles.myFoodText}>🍳 My Food</Text>
        </TouchableOpacity>
      </Link>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((c) => (
          <View key={c} style={styles.category}>
            <Text>{c}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Recipes */}
      {recipes.map((r) => {
        const isFav = favorites.includes(r.id);
        return (
          <View key={r.id} style={styles.card}>
            <Link href={{ pathname: "/recipe", params: r }} asChild>
              <TouchableOpacity>
                <Text style={styles.cardTitle}>{r.name}</Text>
                <Text>
                  {r.difficulty} • {r.prepTime} • {r.calories} kcal
                </Text>
              </TouchableOpacity>
            </Link>

            {/* Favorite Heart */}
            <TouchableOpacity
              style={styles.heart}
              onPress={() => toggleFavorite(r.id)}
            >
              <Text style={{ fontSize: 22 }}>
                {isFav ? "❤️" : "🤍"}
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </ScrollView>
  );
}

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  container: { padding: 20 },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },

  myFoodBtn: {
    marginBottom: 12,
  },

  myFoodText: {
    color: "blue",
    fontSize: 16,
  },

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
    position: "relative",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  heart: {
    position: "absolute",
    right: 16,
    top: 16,
  },
});
