import React from "react";
import { View, useColorScheme } from "react-native";
import { Colors } from "../constants/colors";
import ThemedText from "./ThemedText";

type SettingSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function SettingSection({ title, children }: SettingSectionProps) {

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  return (
    <View className="mt-6 w-full">
      <ThemedText
        className="mb-3 text-[16px] font-bold"
        style={{ color: theme.textSecondary }}
      >
        {title}
      </ThemedText>

      <View
        className="rounded-[14px] px-4"
        style={{
          backgroundColor: theme.surface,
          borderWidth: 1,
          borderColor: theme.border,
        }}
      >
        {children}
      </View>
    </View>
  );
}
