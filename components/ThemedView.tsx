import React from "react";
import { StyleProp, View, ViewProps, ViewStyle, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../constants/colors";

{/*
    This is a custom ThemedView
        Themedview contains all copy of viewprops properties alongside have
        extra properties
        SafeAreaView = a component that access the safe area of your device 
        and keep all content inside it.
        UseSafeAreaInsets =
            is a Hook that acessing space from edges 
            keep the content in safe zone
            and returns properties 
            Like paddingTop, Left, etc
        {...props} = Pass all the other properties to this view component
        children = Represent each child component that are inside parent
        View componenet
*/}
interface ThemedViewProps extends ViewProps {
  className?: string;
  style?: StyleProp<ViewStyle>
  safeArea?: boolean
}

const ThemedView = ({ className = "", style, safeArea = false, children, ...props }: ThemedViewProps) => {

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  const insets = useSafeAreaInsets();

  return (
    <View
      className={className}
      style={[
      safeArea && 
      {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }, style]}
      {...props}
      >
        {children}
    </View>
  );
};

export default ThemedView;