import React from "react";
import { Text, TextProps, useColorScheme, StyleProp, TextStyle } from "react-native";
import { Colors } from "../constants/colors";

{/*
    ThemedTextProps contains all properties of Textprops but have its own
    properties
    Logic:-
        if title true 'Text' color applies, if false 'secondary'  color 
        applies 
    ...props = Represent all the remaining properties 
        Exp# numberOfLines= {1} pass this as [...prop]
        to Text component
    style?: StyleProp<TextStyle> 
          = This is optional component, you dont have to provide or pass this 
          & StyleProp contains a valid React Native Text style
*/}

interface ThemedTextProps extends TextProps {
  title?: boolean;
  className?: string;
  style?: StyleProp<TextStyle>;
}

const ThemedText = ({ title = false, className = "", style, children, ...props
}: ThemedTextProps) => {
  
    // Get device theme
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const textColor = title
    ? theme.text
    : theme.textSecondary;

  return (
    <Text
      className={className}
      style={[
        { 
          color: textColor, 
          fontWeight: title ? "700" : "500",
        }, 
        style]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default ThemedText;