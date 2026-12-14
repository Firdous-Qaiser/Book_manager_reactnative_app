import { View, Text, TouchableOpacity, useColorScheme } from "react-native";
import { Colors } from "../constants/colors";
import ThemedText from "./ThemedText";


{/* 
    SettingItem = A Reusable component means it created at once, but can be used
    multiple times in different situations in your app 

*/}

{/*
    SettingItemProps = onPress() returns void, and danger prop can be or can't 
    be passed, and it contains boolean values
*/}



type SettingItemProps = {
  title: string;
  description: string;
  onPress: () => void;
  danger?: boolean;
};

export default function SettingItem({ title, description, onPress, danger = false
}: SettingItemProps) {

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="flex-row items-center justify-between py-4"
    >
      <View className="mr-3 flex-1">
        <ThemedText
          className="text-[15px] font-semibold"
          style={{
            color: danger ? "#EF4444" : theme.text,
          }}
        >
          {title}
        </ThemedText>

        <ThemedText
          className="mt-1 text-[13px]"
          style={{ color: theme.textSecondary }}
        >
          {description}
        </ThemedText>
      </View>

      <Text
        style={{
          color: theme.textSecondary,
          fontSize: 22,
        }}
      >
        ›
      </Text>
    </TouchableOpacity>
  );
}
