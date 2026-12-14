import React from "react";
import { View, ScrollView, useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import CustomHeader from "../../components/customHeader";

export default function AccountPrivacy() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  {/*
      First create a view and set the height, width and other parameters 
      for inserting the protector icon
      After, positioned the Lock icon to right with the help of another 
      view
      right=0, and bottom=5 => means position the component to right 0 
      edge and upto 5 bottom
      elevation = Controls the shadow effect of a component, EXP, Button
      & Cards raised above the background
  */}

  return (
    <>
      <StatusBar
        style={colorScheme === "dark" ? "light" : "dark"}
      />

      <ThemedView style={{ flex: 1, padding: wp(5) }}>
        <CustomHeader title="Privacy & Security" />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: hp(2.5) }}
        >
          {/* SHIELD/PROTECTION ICON */}
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              marginTop: hp(5.5),
              marginBottom: hp(4.3),
            }}
          >
            <View
              style={{
                height: hp(20),
                width: wp(40),
                borderRadius: wp(20),
                backgroundColor: theme.secondary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name="shield-checkmark"
                size={100}
                color={theme.primary}
              />

              <View
                style={{
                  position: "absolute",
                  bottom: hp(0.6),
                  right: 0,
                  backgroundColor: theme.surface,
                  padding: wp(2.5),
                  borderRadius: wp(7.5),
                  elevation: 3,
                }}
              >
                <Ionicons
                  name="lock-closed"
                  size={25}
                  color={theme.primary}
                />
              </View>
            </View>
          </View>

          <ThemedView
            style={{
              backgroundColor: theme.surface,
              borderRadius: wp(5),
              padding: wp(5.5),
              elevation: 2,
              borderWidth: 1,
              borderColor: theme.border,
            }}
          >
            <ThemedText
              title
              style={{
                fontSize: 22,
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Your Privacy Matters
            </ThemedText>

            <ThemedText
              style={{
                marginTop: hp(2.2),
                fontSize: 15,
                lineHeight: 25,
                textAlign: "center",
                color: theme.text,
              }}
            >
              We respect your privacy and take care to
              protect your personal information. Keep your
              account details private and use a strong
              password to help keep your account secure.
            </ThemedText>

            {/* 
            Flex: 1 = Takes all the available space from its parent container
                add divider as a row 
                    create a Line with  { height : 1 } & { flex: 1}
                    postion it to center
                    then add protection icon
                    and
                    in the end create line again
            */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: hp(3),
              }}
            >
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: theme.border,
                }}
              />

              <Ionicons
                name="shield-checkmark"
                size={30}
                color={theme.primary}
                style={{ marginHorizontal: wp(3) }}
              />

              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: theme.border,
                }}
              />
            </View>

            {/* BOTTOM MESSAGE */}
            <ThemedText
              style={{
                marginTop: hp(1.8),
                textAlign: "center",
                fontSize: 14,
                fontWeight: "600",
                color: theme.primary,
              }}
            >
              Keep your account secure
            </ThemedText>
          </ThemedView>
        </ScrollView>
      </ThemedView>
    </>
  );
}