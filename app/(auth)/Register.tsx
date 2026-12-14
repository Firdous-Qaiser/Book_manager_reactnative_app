import { Alert, Keyboard, Text, TextInput, TouchableWithoutFeedback, useColorScheme } from "react-native";
import { useRouter, Link } from "expo-router";
import { useState } from "react";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedBtn from "../../components/ThemedBtn";
import ThemedTextInput from "../../components/ThemedTextInput";
import { Colors } from "../../constants/colors";
import { useUser } from "../../hooks/useUser";

const Register = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === "dark" ? "dark" : "light"];

  const {user, register} = useUser();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async() => {
    try {

      setError(null)
      setSuccess(null)

      await register(name, email, password) 
      console.log("Account created and logged in successfully");
      setSuccess('Register Successfully');
    } 
    catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

      <ThemedView
        safeArea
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
            Create Account
          </ThemedText>
        </ThemedView>

        {/* Form */}
        <ThemedView className="w-full">

          {/* Full Name */}
          <ThemedText
            className="mb-2 font-medium text-[13px]"
            style={{ marginBottom: hp("1%") }}
          >
            Full Name
          </ThemedText>

          <ThemedTextInput
            value={name}
            onChangeText={setName}
          />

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
          />
          {/* Register Button */}
          <ThemedBtn
            onPress={handleSubmit}
            className="w-full justify-center"
            style={{ height: hp("6.5%") }}
          >
            <Text className="text-white font-bold text-[16px] text-center">
              Create Account
            </Text>
          </ThemedBtn>

          {/* Sign-Up success message */} 
          {success && ( 
            <ThemedText
              className="text-center mt-4"
              style={{
                color: theme.success,
                marginTop: hp("2%")
              }}
            > 
            {success} 
            </ThemedText> 
          )} 
          {/* Sign-up error message */} 
          {error && ( 
            <ThemedText
              className="text-center mt-4"
              style={{
                color: theme.error,
                marginTop: hp("2%")
              }}
            > 
            {error} 
            </ThemedText> 
          )}
        </ThemedView>

        {/* Login */}
        <ThemedView
          className="flex-row items-center"
          style={{ marginTop: hp("5%") }}
        >
          <ThemedText>
            Already have an account?{" "}
          </ThemedText>

          <Link href="/Login" replace>
            <ThemedText title
            className="font-bold">
              Login
            </ThemedText>
          </Link>
        </ThemedView>

      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Register;