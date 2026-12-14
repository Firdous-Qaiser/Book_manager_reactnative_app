import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { View, TextInput, TouchableOpacity, Alert, ActivityIndicator, useColorScheme } from "react-native";
import { router } from "expo-router";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import CustomHeader from "../../components/customHeader";
import { account } from "../../lib/appwrite";

export default function ChangePassword() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  {/* Update password in Appwrite */}

  {/* 

      First perform the basic validation checks
      update OR replace the newpwd with currentpwd in appwrite by 
      using the account class
      If password changed succesfully then reset or clear the pwd 
      states, and if not then show the alert with error msg 

  */}

  {/*
      value={currentPassword} = currentPasswrd is "", intially assign
      the textInput value = currentPwd = ""
      onChangeText={setCurrentPassword} = When user types or other words
      when input changes called {setCurrentPassword} Func to save

      IMPORTANT:

      Loading = false means the save btn is enabled, user can press it
      While save the changes =  Loading is true, means btn is disabled
      After saved the changes = Loading again becomes false

  */}

  const handleChangePassword = async () => {

    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Missing fields", "Please fill in all fields.");
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert(
        "Invalid password", 
        "Your new password must be at least 8 characters long."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(
        "Password mismatch",
        "New password and confirm password do not match."
      );
      return;
    }

    if (currentPassword === newPassword) {
      Alert.alert(
        "Invalid password",
        "Your new password must be different from your current password."
      );
      return;
    }

    try {
      setLoading(true);

      // Appwrite updates the password of the logged-in user
      await account.updatePassword(newPassword, currentPassword);

      Alert.alert(
        "Success",
        "Your password has been changed successfully.",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Unable to change password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <StatusBar
        style={colorScheme === "dark" ? "light" : "dark"}
      />

      <ThemedView
        safeArea
        className="flex-1"
        style={{ backgroundColor: theme.background }}
      >
        <CustomHeader title="Change Password" />

        <View
          className="flex-1"
          style={{
            paddingHorizontal: wp("5%"),
            paddingVertical: hp("2.5%"),
          }}
        >

          <ThemedText
            className="text-[13px]"
            style={{
              color: theme.textSecondary,
              marginBottom: hp("4%"),
            }}
          >
            Update your password to keep your account secure.
          </ThemedText>

          {/* Current Password */}
          <ThemedText
            className="font-medium"
            style={{ marginBottom: hp("1%") }}
          >
            Current Password
          </ThemedText>

          <TextInput
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Enter current password"
            placeholderTextColor={theme.textSecondary}
            secureTextEntry
            autoCapitalize="none"
            className="rounded-xl border"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.text,
              paddingHorizontal: wp("4%"),
              paddingVertical: hp("1.7%"),
              marginBottom: hp("2.5%"),
            }}
          />

          {/* New Password */}
          <ThemedText
            className="font-medium"
            style={{ marginBottom: hp("1%") }}
          >
            New Password
          </ThemedText>

          <TextInput
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Enter new password"
            placeholderTextColor={theme.textSecondary}
            secureTextEntry
            autoCapitalize="none"
            className="rounded-xl border"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.text,
              paddingHorizontal: wp("4%"),
              paddingVertical: hp("1.7%"),
              marginBottom: hp("2.5%"),
            }}
          />

          {/* Confirm Password */}
          <ThemedText
            className="font-medium"
            style={{ marginBottom: hp("1%") }}
          >
            Confirm New Password
          </ThemedText>

          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm new password"
            placeholderTextColor={theme.textSecondary}
            secureTextEntry
            autoCapitalize="none"
            className="rounded-xl border"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.text,
              paddingHorizontal: wp("4%"),
              paddingVertical: hp("1.7%"),
              marginBottom: hp("3%"),
            }}
          />

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleChangePassword}
            disabled={loading} // The value changes everyTime {setloading} state called
            className="items-center justify-center rounded-xl"
            style={{
              backgroundColor: theme.primary,
              opacity: loading ? 0.7 : 1,
              paddingVertical: hp("1.8%"),
              paddingHorizontal: wp("4%"),
            }}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <ThemedText
                className="font-semibold"
                style={{ color: "#FFFFFF" }}
              >
                Save Changes
              </ThemedText>
            )}
          </TouchableOpacity>

        </View>
      </ThemedView>
    </>
  );
}