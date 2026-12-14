
import React, { useState, useCallback } from "react";
import { router, useFocusEffect } from "expo-router";
import { Image, ScrollView, Text, useColorScheme, View, ActivityIndicator } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { account, storage } from "../../lib/appwrite";
import { Colors } from "../../constants/colors";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import Animated, { FadeInDown } from "react-native-reanimated";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedBtn from "../../components/ThemedBtn";
import { useUser } from "../../hooks/useUser";
import CustomHeader from "../../components/customHeader";
import ProfileSettingItem from "../../components/ThemedProfilesetting";
import PersonalInfo from "../screens/personalInfo";

{/* store Bucket ID from Appwrite Storage */}
export const PROFILE_BUCKET_ID = "6ad13fb80015e5e0ccee";

export default function Profile() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];
  const { user, logout } = useUser();

  const [profileName, setProfileName] = useState(user?.name ?? "");
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [loadingPhoto, setLoadingPhoto] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);

  // Increase animation key whenever user opens or returns to Profile
  useFocusEffect(
    useCallback(() => {
      setAnimationKey((prev) => prev + 1);
    }, [])
  );

  {/*
  
    useFocusEffect() = runs this whenever the screen is active or visible,
          EXAMPLE
          when open profile screen, it'll loads the profile image 
          OR
          when go to Edit profile, change the photo and then return back, it 
          runs again and display the updated photo

    useCallback() = helps to prevent the recreation of unneccessary Func, 
          EXAMPLE   
          If name changes and react needs to update the profile screen, with
          callback() we won't recreate the LoadPhoto it stay the same, won't 
          run it repeatedly.
          
    getFile() = get file information means file ID or name 

    getFileViewURL = creates the photo URL created by appwrite by passing 
    bucket id and file id

    imageuri = stores the URL of recently selected photo by adding changes 
    */}

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadProfile = async () => {
        setLoadingPhoto(true);

        try {
          const User = await account.get();

          if (!active) return;
          setProfileName(User.name ?? "");

          try {
            const savedFile = await storage.getFile({
              bucketId: PROFILE_BUCKET_ID,
              fileId: User.$id,
            });

            const imageResult = storage.getFileViewURL(
              PROFILE_BUCKET_ID,
              savedFile.$id
            );

            const imageUrl = `${imageResult.toString()}&t=${Date.now()}`;

            if (active) {
              setProfileImage(imageUrl);
            }
          } catch (error) {
            console.log("Could not load profile photo:", error);

            if (active) {
              setProfileImage(null);
            }
          }
        } catch (error) {
          console.error("Could not refresh profile:", error);
        } finally {
          if (active) {
            setLoadingPhoto(false);
          }
        }
      };

      loadProfile();

      return () => {
        active = false;
      };
    }, [])
  );

  if (!user) {
    return null;
  }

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
        <ThemedView>
          <CustomHeader title="Profile" />
        </ThemedView>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingHorizontal: wp("5%"),
            paddingVertical: hp("2.5%"),
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* PROFILE PHOTO AND NAME */}

          <Animated.View
            key={`profile-${animationKey}`}
            entering={FadeInDown.delay(0).duration(600)}
          >
          <ThemedView className="items-center">
            <View
              className="items-center justify-center overflow-hidden rounded-full"
              style={{
                height: hp("13.5%"),
                width: wp("28%"),
                borderWidth: 2,
                borderColor: theme.secondary,
              }}
            >
              {loadingPhoto ? (
                <ActivityIndicator color={theme.primary} />
              ) : profileImage ? (
                <Image
                  key={profileImage}
                  source={{ uri: profileImage }}
                  className="h-full w-full rounded-full"
                  resizeMode="cover"
                  onError={(event) => {
                    console.log(
                      "Profile image failed to load:",
                      event.nativeEvent
                    );
                  }}
                />
              ) : (
                <Ionicons
                  name="person"
                  size={48}
                  color={theme.secondary}
                />
              )}
            </View>

            <ThemedText
              title
              className="text-[20px] font-bold"
              style={{
                marginTop: hp("2%"),
              }}
            >
              {profileName}
            </ThemedText>

            {/* EDIT PROFILE */}
            <ThemedBtn
              className="flex-row items-center justify-center rounded-[10px]"
              style={{
                marginTop: hp("2.5%"),
                paddingHorizontal: wp("5%"),
                paddingVertical: hp("1.5%"),
              }}
              onPress={() => router.push("/screens/Edit_profile")}
            >
              <Ionicons
                name="create-outline"
                size={17}
                color={theme.surface}
              />

              <Text
                className="ml-2 text-[14px] font-semibold"
                style={{ color: theme.surface }}
              >
                Edit Photo
              </Text>
            </ThemedBtn>
          </ThemedView>
          </Animated.View>

          {/* SETTINGS */}

          <Animated.View
            key={`settings-${animationKey}`}
            entering={FadeInDown.delay(250).duration(600)}
          >
          <ThemedView
            className="overflow-hidden rounded-[18px]"
            style={{
              marginTop: hp("4%"),
              backgroundColor: theme.surface,
            }}
          >
            <ProfileSettingItem
              title="Personal Information"
              icon="person-outline"
              onPress={() => router.push("/screens/personalInfo")}
            />
            {/* BorderTopWidth here is like a divider horizontal link btw */}
            <View
              style={{
                borderTopWidth: 1,
                borderColor: theme.border,
              }}
            />

            <ProfileSettingItem
              title="Account & Security"
              icon="shield-checkmark-outline"
              onPress={() => {router.push("/screens/accountPrivacy")}}
            />
          </ThemedView>
          </Animated.View>
          
          {/* LOG OUT */}

          <Animated.View
            key={`logout-${animationKey}`}
            entering={FadeInDown.delay(500).duration(600)}
          >
          <ThemedBtn
            className="flex-row items-center justify-center rounded-[12px]"
            style={{
              marginTop: hp("3.5%"),
              paddingVertical: hp("1.8%"),
              backgroundColor: theme.primary,
              borderWidth: 1,
              borderColor: theme.border,
            }}
            onPress={logout}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color={theme.surface}
            />

            <ThemedText
              title
              className="ml-2 text-[15px]"
              style={{ color: theme.surface }}
            >
              Log Out
            </ThemedText>
          </ThemedBtn>
          </Animated.View>
        </ScrollView>
      </ThemedView>
    </>
  );
}
