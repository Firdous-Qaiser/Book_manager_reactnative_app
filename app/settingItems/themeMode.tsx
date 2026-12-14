import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View, Switch } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import CustomHeader from "../../components/customHeader";

{/*
    *****************************IMPORTANT******************************
    
    ADK File = Android developemnt kit 
    Whats build developement

    Expo take the app and uploads it in the waiting queue
    Once the bulding is finished, the return a ADK file
    Download that file
    Send it to your phone, and install it
    open it in your phone to runs the output
    You can update the code and test it after 
    with the code 
    { npx expo start --dev-client lan }
*/}
export default function Appearance() {

  const [isDark, setIsDark] = useState(false);
  const theme = Colors[isDark ? "dark" : "light"];

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />

      <ThemedView
        safeArea
        className="flex-1"
        style={{ backgroundColor: theme.background }}
      >
        <CustomHeader title="Appearance" />

        <View
          className="p-5"
          style={{ padding: wp(5) }}
        >
          <ThemedText
            className="text-[14px] mb-5"
            style={{
              color: theme.textSecondary,
              marginBottom: hp(2.5),
            }}
          >
            Choose how your app looks.
          </ThemedText>

          <View
            className="flex-row items-center justify-between p-4 rounded-xl"
            style={{
              backgroundColor: theme.surface,
              padding: wp(4),
              borderRadius: wp(3),
            }}
          >
            <View className="flex-1">
              <ThemedText className="text-[16px] font-semibold">
                Dark Mode
              </ThemedText>

              <ThemedText
                className="text-[13px] mt-1"
                style={{
                  color: theme.textSecondary,
                  marginTop: hp(0.5),
                }}
              >
                {isDark ? "Dark mode is enabled" : "Light mode is enabled"}
              </ThemedText>
            </View>

            {/*       
                trackColor = When the toggle is false set the color to border 
                one's

                thumbColor = the round one in the switch remains white regardless
                its ON or OFF
            */}
            <Switch
              value={isDark}
              onValueChange={setIsDark}
              trackColor={{
                false: theme.border,
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      </ThemedView>
    </>
  );
}