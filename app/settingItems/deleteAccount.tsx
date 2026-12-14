import React, { useContext, useState } from "react";
import { Alert, ActivityIndicator, TextInput, TouchableOpacity, View, useColorScheme } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import { UserContext } from "../../contexts/UserContext";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import CustomHeader from "../../components/customHeader";

export default function DeleteAccount() {
  {/* 
    userContext a built-in react hook that reads the user account details from UserContext object 
    ans save it
  */}
  const userContext = useContext(UserContext);
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSendOTP() {
    if (!phone.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter your mobile number and account password.");
      return;
    }

    try {
      setLoading(true);

      if (!userContext) {
        throw new Error("User context is unavailable.");
      }
      await userContext.sendOTP(phone.trim(), password);

      setOtpSent(true);
      setPassword("");

      Alert.alert("Success", "Verification code sent to your mobile number.");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Could not send OTP.");
    } finally {
      setLoading(false);
    }
  }

  function handleDeleteAccount() {
    if (!otp.trim()) {
      Alert.alert("Error", "Please enter the verification code.");
      return;
    }

    Alert.alert(
      "Delete Account",
      "Are you sure you want to permanently delete your account? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          // not a normal cancel btn, that's the danger one, action on this button is irreversable //
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);

              if (!userContext) {
                throw new Error("User context is unavailable.");
              }

              await userContext.verifyOTP(otp.trim());

              Alert.alert(
                "Success",
                "Your account has been deleted successfully."
              );

              router.replace("/Login");
            } catch (error: any) {
              Alert.alert(
                "Error",
                error.message || "Account deletion failed."
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  }

  return (
    <ThemedView style={{ flex: 1, padding: wp(5) }}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <CustomHeader title="Delete Account" />

      <View style={{ marginTop: hp(3) }}>
        <ThemedText style={{ fontSize: 22, fontWeight: "bold" }}>
          Delete your account
        </ThemedText>

        <ThemedText style={{ marginTop: hp(1.2), lineHeight: 22 }}>
          Verify your mobile number before permanently deleting your account.
        </ThemedText>

        {!otpSent ? (
          <>
            <ThemedText style={{ marginTop: hp(3), marginBottom: hp(1) }}>
              Mobile Number
            </ThemedText>

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="+447XXXXXXXXX"
              placeholderTextColor={theme.secondary}
              keyboardType="phone-pad"
              style={{
                borderWidth: 1,
                borderColor: theme.border,
                borderRadius: wp(2.5),
                padding: wp(3.5),
                color: theme.text,
              }}
            />

            <ThemedText style={{ marginTop: hp(2.5), marginBottom: hp(1) }}>
              Current Account Password
            </ThemedText>

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={theme.secondary}
              secureTextEntry
              style={{
                borderWidth: 1,
                borderColor: theme.border,
                borderRadius: wp(2.5),
                padding: wp(3.5),
                color: theme.text,
              }}
            />

            <TouchableOpacity
              onPress={handleSendOTP}
              disabled={loading}
              style={{
                backgroundColor: theme.primary,
                padding: hp(1.8),
                borderRadius: wp(2.5),
                alignItems: "center",
                marginTop: hp(2.5),
              }}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <ThemedText style={{ color: "#FFFFFF", fontWeight: "bold" }}>
                  Send OTP
                </ThemedText>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <>
            <ThemedText style={{ marginTop: hp(3), marginBottom: hp(1) }}>
              Verification Code
            </ThemedText>

            <TextInput
              value={otp}
              onChangeText={setOtp}
              placeholder="Enter 6-digit OTP"
              placeholderTextColor={theme.secondary}
              maxLength={6}
              style={{
                borderWidth: 1,
                borderColor: theme.border,
                borderRadius: wp(2.5),
                padding: wp(3.5),
                color: theme.text,
              }}
            />

            <TouchableOpacity
              onPress={handleDeleteAccount}
              disabled={loading}
              style={{
                backgroundColor: "#DC2626",
                padding: hp(1.8),
                borderRadius: wp(2.5),
                alignItems: "center",
                marginTop: hp(2.5),
              }}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <ThemedText style={{ color: "#FFFFFF", fontWeight: "bold" }}>
                  Verify OTP & Delete Account
                </ThemedText>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setOtp("");
                setOtpSent(false);
              }}
              disabled={loading}
              style={{ marginTop: hp(2.2), alignItems: "center" }}
            >
              <ThemedText style={{ color: theme.primary }}>
                Change mobile number
              </ThemedText>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ThemedView>
  );
}