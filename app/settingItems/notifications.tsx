import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View, ScrollView, Switch, useColorScheme, Alert, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import CustomHeader from "../../components/customHeader";

{/*
    setNotificationHandler = This FUNC controls how the notification 
    displayed while user using the app
    Banner = The small icon at the top of your phone screen
    List = The notification appears in the List of your phone 
*/}
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function NotificationsScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  {/*
        readingReminder = stores the current value
        setReadingRemainder = uses the change that value
  */}
  const [readingReminder, setReadingReminder] = useState(false);

  {/*
    This Func runs everytime user chnages the notification switch
    If switch is turn on, then check the user Operating System is 
    android 
    Create a channel, and set the unique ID called daily-remainder,
    and set the priority HIGH
  */}
  const handleReminderToggle = async (enabled: boolean) => {
    try {
      if (enabled) {
        if (Platform.OS === "android") {
          await Notifications.setNotificationChannelAsync(
            "daily-reminders",
            {
              name: "Reading Reminders",
              importance: Notifications.AndroidImportance.HIGH,
              sound: "default",
            }
          );
        }

        {/*
            This will check if the user allowed or granted the notification
            permission in their phone settings
            Notifications.getPermissionsAsync(); = get the permission info
            This Func returns a object containing proeprty { status }, take 
            the variable and give it a new variable { existing status }
            Save the status variable with let keyword because it might be 
            chnage later
        */}
        const { status: existingStatus } =
          await Notifications.getPermissionsAsync();

        let finalStatus = existingStatus;

        {/* ask permissions if not granted */}
        if (existingStatus !== "granted") {
          const { status } = await Notifications.requestPermissionsAsync();
          finalStatus = status;
        }

        {/* Stops if permission not granted */}
        if (finalStatus !== "granted") {
          Alert.alert(
            "Permission Required",
            "Please allow notifications in your phone settings."
          );
          return;
        }

        {/*
            This Func schedule the notification
            set content or body of the notification
            chk if the OS = android then add the ID 
            and 
            if the OS = IOS then add {{}}
            trigger = null = means send it immediately 
            and in the Last
            set the reading remainder to { true }
        */}
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Time to read! 📚",
            body: "Take a few minutes to continue reading your book.",
            sound: "default",
            ...(Platform.OS === "android"
              ? { channelId: "daily-reminders" }
              : {}),
          },
          trigger: null,
        });

        setReadingReminder(true);
      } else {
        setReadingReminder(false);
      }
    }
    // Display an error message on your Phone screen
    catch (error) {
      Alert.alert(
        "Error",
        "Could not send your notification. Please try again."
      );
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
        <CustomHeader title="Notifications" />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            padding: wp(5),
            paddingBottom: hp(4),
          }}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText
            className="text-[14px] mb-7"
            style={{
              color: theme.textSecondary,
              marginBottom: hp(3.5),
            }}
          >
            Manage your reading notifications.
          </ThemedText>

          <ThemedText
            className="text-[19px] font-bold mb-4"
            style={{ marginBottom: hp(2) }}
          >
            Reading Reminder
          </ThemedText>

          <View
            className="rounded-3xl px-4"
            style={{
              backgroundColor: theme.surface,
              borderWidth: 1,
              borderColor: theme.border,
              borderRadius: wp(6),
              paddingHorizontal: wp(4),
            }}
          >
            <View
              className="flex-row items-center py-5"
              style={{ paddingVertical: hp(2.5) }}
            >
              {/* ICON */}
              <View
                className="h-14 w-14 rounded-2xl items-center justify-center"
                style={{
                  backgroundColor:
                    colorScheme === "dark"
                      ? theme.secondary
                      : "#E8F1FF",
                  height: hp(7),
                  width: wp(14),
                  borderRadius: wp(4),
                }}
              >
                <Ionicons
                  name="book-outline"
                  size={28}
                  color={theme.primary}
                />
              </View>

              {/* TEXT */}
              <View
                className="flex-1 ml-4 mr-2"
                style={{
                  marginLeft: wp(4),
                  marginRight: wp(2),
                }}
              >
                <ThemedText className="text-[15px] font-semibold">
                  Reading Reminder
                </ThemedText>

                <ThemedText
                  className="text-[13px] mt-1"
                  style={{ color: theme.textSecondary }}
                >
                  Send me a reminder to continue reading.
                </ThemedText>
              </View>

              {/* SWITCH */}
              <Switch
                value={readingReminder}
                onValueChange={handleReminderToggle}
                trackColor={{
                  false: "#D1D5DB",
                  true: theme.primary,
                }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </ScrollView>
      </ThemedView>
    </>
  );
}