import { useContext } from "react";
import { View, FlatList, Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import { GalleryContext } from "./_layout";

export default function GalleryScreen() {
  const { photos } = useContext(GalleryContext);

  if (photos.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 16, color: "#555" }}>No photos captured yet!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={photos}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item }} style={styles.image} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f5f5f5" },
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  image: { width: "100%", height: 180 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
