import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  const handleOpenCamera = () => {
    router.push("/camera"); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📷 My Camera App</Text>

      <TouchableOpacity style={styles.button} onPress={handleOpenCamera}>
        <Text style={styles.buttonText}>Open Camera</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Capture your memories in style!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e2f",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 50,
  },
  button: {
    backgroundColor: "#4e73df",
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 5, 
    shadowColor: "#000", 
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 40,
    color: "#aaa",
    fontSize: 14,
    textAlign: "center",
  },
});
