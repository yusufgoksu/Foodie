import { Link, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function Favorites() {
  const params = useLocalSearchParams<any>();
  const favorites = params.favorites
    ? JSON.parse(params.favorites as string)
    : [];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>❤️ Favorites</Text>

      {favorites.length === 0 && (
        <Text>No favorite recipes yet.</Text>
      )}

      {favorites.map((name: string, idx: number) => (
        <Text key={idx} style={styles.item}>• {name}</Text>
      ))}

      <Link href="/" style={styles.back}>← Back</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 16 },
  item: { fontSize: 16, marginBottom: 8 },
  back: { marginTop: 20, color: "blue" },
});
