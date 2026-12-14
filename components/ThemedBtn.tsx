import React from "react";
import { Pressable, PressableProps, StyleProp, useColorScheme, ViewStyle } from "react-native";
import { Colors } from "../constants/colors";

interface ThemedBtnProps extends PressableProps {
  className?: string;
  style?: StyleProp<ViewStyle>
}

const ThemedBtn = ({
  className = "",
  style,
  children,
  ...props
}: ThemedBtnProps) => {
  
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  return (
    <Pressable
      className={className}
      style={[
        {
          backgroundColor: theme.primary,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Pressable>
  );
};

export default ThemedBtn;