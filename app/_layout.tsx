import { Stack } from "expo-router";
import { createContext, useState } from "react";

type GalleryContextType = {
  photos: string[];
  setPhotos: React.Dispatch<React.SetStateAction<string[]>>;
};

export const GalleryContext = createContext<GalleryContextType>({
  photos: [],
  setPhotos: () => {},
});

export default function Layout() {
  const [photos, setPhotos] = useState<string[]>([]);

  return (
    <GalleryContext.Provider value={{ photos, setPhotos }}>
      <Stack
        screenOptions={{
          headerTransparent: true,
          headerTitleAlign: "center",
          headerTintColor: "#d5d5d5ff", 
          headerTitleStyle: { fontSize: 20, fontWeight: "bold" }, 
        }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="camera" options={{ title: "Camera" }} />
        <Stack.Screen name="gallery" options={{ title: "Gallery" }} />
      </Stack>
    </GalleryContext.Provider>
  );
}