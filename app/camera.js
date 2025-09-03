import { useState, useRef, useContext } from "react";
import { View, StyleSheet, Image, TouchableOpacity, Text } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { GalleryContext } from "./_layout";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState("back");
  const cameraRef = useRef(null);
  const router = useRouter();
  const { photos, setPhotos } = useContext(GalleryContext);

  if (!permission) return <View style={styles.center}><Text>Loading...</Text></View>;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>Camera permission required</Text>
        <TouchableOpacity style={styles.grantButton} onPress={requestPermission}>
          <Text style={styles.grantButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotos([...photos, photo.uri]);
    }
  };

  const flipCamera = () => setFacing(facing === "back" ? "front" : "back");

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} facing={facing} />

      <View style={styles.overlay}>
        <TouchableOpacity style={styles.circleButton} onPress={flipCamera}>
          <Text style={styles.icon}>🔄</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bigCircleButton} onPress={takePicture}>
          <Text style={styles.icon}>📸</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.circleButton} onPress={() => router.push("/gallery")}>
          <Text style={styles.icon}>🖼</Text>
        </TouchableOpacity>
      </View>
      
      {photos.length > 0 && (
        <Image source={{ uri: photos[photos.length - 1] }} style={styles.preview} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  camera: { flex: 1 },
  overlay: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  circleButton: {
    backgroundColor: "#ffffff88",
    padding: 15,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  bigCircleButton: {
    backgroundColor: "#ffffffcc",
    padding: 25,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },
  icon: { fontSize: 24 },
  preview: {
    position: "absolute",
    bottom: 100,
    right: 20,
    width: 70,
    height: 100,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  permissionText: { color: "#fff", fontSize: 16, marginBottom: 10 },
  grantButton: { backgroundColor: "#4e73df", padding: 12, borderRadius: 8 },
  grantButtonText: { color: "#fff", fontWeight: "bold" },
});
