import React from "react";
import { TouchableOpacity, useColorScheme } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Colors } from "../constants/colors";
import ThemedText from "./ThemedText";

type Props = {
  title: string;
};

export default function CustomHeader({ title }: Props) {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  return (
    <TouchableOpacity
      onPress={() => router.back()}
      className="mt-3 flex-row items-center px-[16px] py-[14px]"
    >
      <Ionicons
        name="arrow-back"
        size={24}
        color={theme.text}
      />

      <ThemedText className="ml-[12px] text-[18px] font-bold">
        {title}
      </ThemedText>
    </TouchableOpacity>
  );
}
