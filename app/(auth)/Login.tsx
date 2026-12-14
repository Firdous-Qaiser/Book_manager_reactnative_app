import { Alert, Keyboard, Text, TextInput, TouchableWithoutFeedback, useColorScheme } from "react-native";
import { Link } from "expo-router";
import { useState } from "react";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedBtn from "../../components/ThemedBtn";
import { Colors } from "../../constants/colors";
import { useUser } from "../../hooks/useUser";
import ThemedTextInput from "../../components/ThemedTextInput";

const Login = () => {

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  const { user, login} = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async() => {
    try 
    {
      setError(null);
      setSuccess(null);
      await login(email, password)
      setSuccess('Login Successfully');

      }
    catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView
        className="flex-1 w-full items-center justify-center"
        style={{ paddingHorizontal: wp("6%") }}
      >
        {/* Header */}
        <ThemedView
          className="w-full items-center"
          style={{ marginBottom: hp("5%") }}
        >
          <ThemedText
            title
            className="text-[22px] font-bold text-center"
          >
            Login to Your Account
          </ThemedText>
        </ThemedView>

        <ThemedView className="w-full">

          {/* Email */}
          <ThemedText
            className="mb-2 font-medium text-[13px]"
            style={{ marginBottom: hp("1%") }}
          >
            Email
          </ThemedText>

          <ThemedTextInput
            value={email}
            onChangeText={setEmail}
            style={{
              color: theme.text,
              backgroundColor: theme.surface,
              borderColor: theme.border,
              borderWidth: 1,
            }}
          />

          {/* Password */}
          <ThemedText
            className="mb-2 font-medium text-[13px]"
            style={{ marginBottom: hp("1%") }}
          >
            Password
          </ThemedText>

          <ThemedTextInput
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={{
              color: theme.text,
              backgroundColor: theme.surface,
              borderColor: theme.border,
              borderWidth: 1,
            }}
          />

          {/* Login Button */}
          <ThemedBtn
            onPress={handleSubmit}
            className="w-full justify-center"
            style={{ height: hp("6.5%") }}
          >
            <Text className="text-white font-bold text-[16px] text-center">
              Login
            </Text>
          </ThemedBtn>

          {/* Sign-in Success message */} 
        {success && ( 
          <ThemedText
            className="text-green-500 text-center mb-4"
            style={{ marginBottom: hp("2%") }}
          > 
          {success} 
          </ThemedText> 
        )} 
        {/* Sign-in error message */} 
        {error && ( 
          <ThemedText
            className="text-center mb-4"
            style={{
              color: theme.error,
              marginBottom: hp("2%")
            }}> 
          {error} 
          </ThemedText> 
        )}

        </ThemedView>

        {/* Register */}
        <ThemedView
          className="flex-row items-center"
          style={{ marginTop: hp("5%") }}
        >
          <ThemedText>
            Don't have an account?{" "}
          </ThemedText>

          <Link href="/Register">
            <ThemedText 
            title 
            className="font-bold">
              Register
            </ThemedText>
          </Link>
        </ThemedView>

      </ThemedView>
    </TouchableWithoutFeedback>
  );
};
export default Login;