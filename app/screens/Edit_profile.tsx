import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView, useColorScheme, Alert, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Permission, Role } from "react-native-appwrite";
import { account, storage } from "../../lib/appwrite";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedBtn from "../../components/ThemedBtn";
import CustomHeader from "../../components/customHeader";
import { useUser } from "../../hooks/useUser";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";

/* store Bucket ID from Appwrite Storage */
export const PROFILE_BUCKET_ID = "6ad13fb80015e5e0ccee";

export default function EditProfile() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];
  const { user } = useUser();

  {/*
    ProfileImageUri = stores the uri currently displayed on the screen
    selectedImageuri = stores the uri of newly selected Image before saving it
    PhotoType = stores the type of image e.g png, jpeg
    saving = Tracks weather the profile changes is being saved
    loadingPhoto = Tracks weather the profile image is being loaded.
  */}
  const [fullName, setFullName] = useState(user?.name ?? "");
  const [email] = useState(user?.email ?? "");
  const [profileImageUri, setProfileImageUri] = useState<string | null>(null);
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
  const [PhotoType, setPhotoType] = useState("image/jpeg");
  const [saving, setSaving] = useState(false);
  const [loadingPhoto, setLoadingPhoto] = useState(true);

  {/*
    useEffect runs when the user ID changes, The will read & display saved image 
    on profile screen

    *********************************IMPORTANT**************************************
     
      To run Func inside the useEffect you'll have to define it exp loadPhoto() to run

      First, check if the user is logged if yes then go further

      After, check if the Logged in user has created a storage Bucket. 

      Get the uploaded image URL File from Appwrite storage bucket and 
      set the file id and uploaded image id using storage.getFile().

      Get the Uploaded image URL by calling GET method and passing Bucket
      and uploaded image ID and convert the return URL into normal Java
      string

      After, add a timestamp parameter 't' with the uploaded image URL as
      string

                  EXP  `${imageUrl}&t=${Date.now()}`

      [ACTIVE] true means screen is active, but if screen is replaced or 
      component unmounts means [ACTIVE] is false

  */}

  useEffect(() => {
    let active = true;

    const loadPhoto = async () => {
      if (!user?.$id) {
        setLoadingPhoto(false);
        return;
      }

      try {
        const file = await storage.getFile({
          bucketId: PROFILE_BUCKET_ID,
          fileId: user.$id,
        });

        const imageUrl = storage.getFileViewURL(PROFILE_BUCKET_ID, file.$id).toString();

        const recentImage = `${imageUrl}&t=${Date.now()}`;

        if (active) {
          setProfileImageUri(recentImage);
        }
      } catch (error) {
        console.log("No saved profile photo:", error);
        if (active) {
          setProfileImageUri(null);
        }} 

        finally {
        if (active) {
          setLoadingPhoto(false);
        }
      }
    };

    loadPhoto();

    return () => {
      active = false;
    };
  }, [user?.$id]);

  {/*
    LaunchImageLibraryAsync = This will open the gallery, allow editing to true, 
    crop in 1:1 aspect, and quality to 80%

    Check if user select the photo and didn't cancel it, then get the first selected 
    photo assets[0] 
                    assets: [
                      {
                        uri: "file:///phone/gallery/photo1.jpg",
                        fileName: "photo1.jpg",
                        mimeType: "image/jpeg"
                      }
                    ]
    At last, set the uri and type of selected photo, and set the profile image 
    on screen

  */}
  const ProfileImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];

        setSelectedImageUri(asset.uri);
        setPhotoType(asset.mimeType ?? "image/jpeg");

        setProfileImageUri(asset.uri);
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert("Error", "Could not select your photo.");
    }
  };

  {/*
    This Func save the changes to user's profile

      If Fullname is null or contain empty spaces, show error

      check if saving is true, means when the user click save changes and it's 
      in process, then stop the Func instead of calling it again

      when user clicked it, update the user name using the account object, if
      user select photo from device, then fetch the location of photo

      response.blob() = get photo data so that upload it to appwrite

      mimeType = saves the file extension EXP if image.png save png 

      Prepare the photo info and permissions for Appwrite

      Before uploading, check if there is any existing file for the same user ID

      if Yes, then delete the file before uploading the new 

      Upload the file using createFile method() and use method() to get File as 
      in useEffect()

  */}
  const saveChanges = async () => {
    if (!user?.$id) {
      Alert.alert("Error", "Please log in again.");
      return;
    }
    if (saving) return;

    setSaving(true);

    try {

      if (selectedImageUri) {
        const response = await fetch(selectedImageUri);
        const blob = await response.blob();

        const mimeType = PhotoType || "image/jpeg";

        const extension =
          mimeType === "image/png"
            ? "png"
            : mimeType === "image/webp"
              ? "webp"
              : "jpg";

        const file = {
          name: `profile-${user.$id}.${extension}`,
          type: mimeType,
          size: blob.size,
          uri: selectedImageUri,
        };

        const permissions = [
          Permission.read(Role.any()),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ];


        try {
          await storage.getFile({
            bucketId: PROFILE_BUCKET_ID,
            fileId: user.$id,
          });

          await storage.deleteFile({
            bucketId: PROFILE_BUCKET_ID,
            fileId: user.$id,
          });
        } catch (error) {
          console.log("No previous photo to replace.");
        }

        const uploadedFile = await storage.createFile({
          bucketId: PROFILE_BUCKET_ID,
          fileId: user.$id,
          file,
          permissions,
        });

        await storage.getFile({
          bucketId: PROFILE_BUCKET_ID,
          fileId: uploadedFile.$id,
        });

        const photoUrl = storage
          .getFileViewURL(PROFILE_BUCKET_ID, uploadedFile.$id)
          .toString();

        const profileImageurl = `${photoUrl}&t=${Date.now()}`;

        setProfileImageUri(profileImageurl);
        setSelectedImageUri(null);
      }

      Alert.alert("Success", "Profile changes saved!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      console.error("Save profile error:", error);

      Alert.alert(
        "Save failed",
        `Your profile could not be saved`
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <ThemedView
        safeArea
        className="flex-1"
        style={{ backgroundColor: theme.background }}
      >
        <CustomHeader title="Edit Photo" />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: "center",
            paddingHorizontal: wp("5%"),
            paddingVertical: hp("2%"),
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* PROFILE PHOTO */}
          <ThemedView className="items-center">
            <View
              style={{
                height: wp("28%"),
                width: wp("28%"),
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                borderRadius: wp("14%"),
                borderWidth: 2,
                borderColor: theme.secondary,
              }}
            >
              {loadingPhoto && !selectedImageUri ? (
                <ActivityIndicator color={theme.primary} />
              ) : profileImageUri ? (
                <Image
                  key={profileImageUri}
                  source={{ uri: profileImageUri }}
                  className="h-full w-full rounded-full"
                  resizeMode="cover"
                  onError={(event) => {
                    console.log(
                      "Edit profile image error:",
                      event.nativeEvent
                    );
                  }}
                />
              ) : (
                <Text 
                style={{ 
                  color: theme.textSecondary, 
                  textAlign: "center"
                }}>
                  No photo selected
                </Text>
              )}
            </View>

            <TouchableOpacity
              onPress={ProfileImage}
              disabled={saving}
              style={{ marginTop: hp("1.5%") }}
            >
              <ThemedText
                style={{ color: theme.primary }}
                className="text-[13px] font-semibold"
              >
                Change Photo
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>

          {/* SAVE BUTTON */}
          <ThemedBtn
            className="items-center rounded-[12px] py-4"
            style={{
              marginTop: hp("5%"),
              height: hp("6%"),
              width: wp("32%"),
            }}
            onPress={saveChanges}
            disabled={saving}
          >
            <Text
              style={{
                color: theme.surface,
                fontWeight: "600",
              }}
            >
              {saving ? "Saving..." : "Save Changes"}
            </Text>
          </ThemedBtn>
        </ScrollView>
      </ThemedView>
    </>
  );
}