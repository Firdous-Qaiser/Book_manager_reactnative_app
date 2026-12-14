import React from "react";
import { TextInput, TextInputProps, useColorScheme, StyleProp, TextStyle } from "react-native";
import { Colors } from "../constants/colors";

{/*
    ThemedTextInputProps inherits all properties of TextInputProps
    alongside having their own properties 
    
    =======EXP:- value, onChangeText, placeholder ========
*/}
interface ThemedTextInputProps extends TextInputProps {
  className?: string;
  style?: StyleProp<TextStyle>;
}

const ThemedTextInput = ({ className = "", style, ...props}: ThemedTextInputProps) => {
  
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  return (
    <TextInput
      className={`w-full h-[45px] px-4 mb-5 rounded-[12px] ${className}`}
      style={[
        {
          color: theme.text,
          backgroundColor: theme.surface,
          borderColor: theme.border,
          borderWidth: 1,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedTextInput;