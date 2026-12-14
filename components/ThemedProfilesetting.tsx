import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View, useColorScheme } from "react-native";
import ThemedText from "./ThemedText";
import { Colors } from "../constants/colors";

{/*
    Ionicons.glyphMap = Object containing icons names
    typeof = Get the Typescript type of that object
    keyof = Extract the valid icon names that exist in Ionicons Library
*/}

type ProfileSettingItemProps = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
};

export default function ProfileSettingItem({ title, icon, onPress}: ProfileSettingItemProps) {

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  return (
    <TouchableOpacity
      className="flex-row items-center px-5 py-5"
      onPress={onPress}
    >
      <View
        className="h-[42px] w-[42px] items-center justify-center rounded-full"
        style={{ backgroundColor: theme.background }}
      >
        <Ionicons
          name={icon}
          size={21}
          color={theme.primary}
        />
      </View>

      <ThemedText title className="ml-4 flex-1 text-[15px]">
        {title}
      </ThemedText>

      <Ionicons
        name="chevron-forward-sharp"
        size={20}
        color={theme.text}
      />
    </TouchableOpacity>
  );
}
