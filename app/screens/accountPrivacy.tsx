import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { View, ScrollView, useColorScheme } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import CustomHeader from "../../components/customHeader";
import SettingItem from "../../components/ThemedSettingitems";
import SettingSection from "../../components/ThemedSettingsections";
import Animated, { ZoomIn } from "react-native-reanimated"

export default function AccountSettings() {

  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  {/*
    Openscreen() will be use to navigate between the settingitems Later

    router.push() tells react native to navigate to diff screen along the 
    passed para if any

    (screen as any) = Tells the javscipt to treat value of screen as any 
    type => (any type) => means the variable can hold any data type

    IMPORTANT!
    First the code said screen as string then screen: any

    First Line:
      Tells the when you call the Func(), you must give string or text

      Second Line:
      Tells Javascript pass string value to router.push() without check
      the valid route that matches or expect by Expo router
  */}
  
  const openScreen = (screen: string) => {
    router.push(screen as any);
  };

  return (
    <>
      <StatusBar
        style={colorScheme === "dark" ? "light" : "dark"}
      />
      <Animated.View
        entering={ZoomIn.duration(500)}
        style={{ flex: 1 }}
      >
      <ThemedView
        safeArea
        className="flex-1"
        style={{ backgroundColor: theme.background }}
      >
        <CustomHeader title="Account & Settings" />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingHorizontal: wp("5%"),
            paddingTop: hp("2.5%"),
            paddingBottom: hp("4%"),
          }}
          showsVerticalScrollIndicator={false}
        >
          <View className="w-full">
            <ThemedText
              className="mt-1 text-[14px]"
              style={{ color: theme.textSecondary }}
            >
              Manage your account and app preferences.
            </ThemedText>
          </View>

          {/* ACCOUNT SECTION */}
          <SettingSection title="Account">

            <SettingItem
              title="Change Password"
              description="Update your account password"
              onPress={() => openScreen("/settingItems/changepwd")}
            />
        
        { /* a divider between the items, a horizontal line */}
            
            <View
              style={{
                height: 1,
                backgroundColor: theme.border,
              }}
            />

            <SettingItem
              title="Privacy & Security"
              description="Manage your account security"
              onPress={() => openScreen("/settingItems/privacy&security")}
            />

            <View
              style={{
                height: 1,
                backgroundColor: theme.border,
              }}
            />

            <SettingItem
              title="Delete Account"
              description="Permanently delete your account"
              danger
              onPress={() => openScreen("/settingItems/deleteAccount")}
            />

          </SettingSection>

          {/* APP SETTINGS SECTION */}
          <SettingSection title="App Settings">

            <SettingItem
              title="Notifications"
              description="Manage app notifications"
              onPress={() => openScreen("/settingItems/notifications")}
            />

            <View
              style={{
                height: 1,
                backgroundColor: theme.border,
              }}
            />

            <SettingItem
              title="Appearance"
              description="Light, dark or system theme"
              onPress={() => openScreen("/settingItems/themeMode")}
            />

          </SettingSection>

        </ScrollView>
      </ThemedView>
    </Animated.View>
    </>
  );
}