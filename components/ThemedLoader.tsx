import { ActivityIndicator, useColorScheme } from "react-native";
import { Colors } from "../constants/colors";
import ThemedView from "./ThemedView";

const ThemedLoader = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  return (
    <ThemedView className="items-center justify-center py-10">
      <ActivityIndicator size="large" color={theme.text} />
    </ThemedView>
  );
};

export default ThemedLoader;