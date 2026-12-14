import React, { useCallback, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect, router } from "expo-router";
import { ScrollView, View, useColorScheme, Alert } from "react-native";
import { account, databases } from "../../lib/appwrite";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedTextInput from "../../components/ThemedTextInput";
import ThemedBtn from "../../components/ThemedBtn";
import CustomHeader from "../../components/customHeader";
import { useUser } from "../../hooks/useUser";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import Animated, { ZoomIn } from "react-native-reanimated"

const DATABASE_ID = "6aa5d7e7001ed786d62a";
const COLLECTION_ID = "6ad33a5b00274536998d";

export default function PersonalInfo() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];
  const { user } = useUser();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");

  const [personalFileExist, setPersonalFileExist] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  {/*

    personalFileExist = if true, then update document with personal data , or 
    false then create doc

    editing = set to true when fields become editable, simply when user click 
    edit button to update/upload personal information.

    saving = set to true, when we in the process of either creating doc or get 
    doc from appwrite , simply click to save chnages it become saving before 
    display the changings

  */}

  {/*
    active is true means the screen is active or visible

    usecallback() = Helps you to prevent the Function recreation, if the Func
    constins the definition of update the name and Load photo, it will run the 
    part that's updated instead of run the Func again

    First, check if the user exist or logged in, if user, then get the user
    credentials by using account method from appwrite file

    *****************************IMPORTANT*****************************

    We needed to add the phone_no and DOB into the appwrite database document

    For that, we get appwrite document that we created and set docId as userid , 

    Further, setting the values into the appwrite personal_info document.

    try {
    } catch {
    } both have if(!active) return that means in try {}, before displaying
      the personal data confirms if the user left the screen, if yes stop the 
      code [return], catch {} means appwrite fails to load data, here it means
      check if the user left the screen before clearing the data 

  */}
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadInformation = async () => {
        if (!user?.$id) {
          setLoading(false);
          return;
        }

        try {
          setLoading(true);

          const currentUser = await account.get();

          if (!active) return;

          setFullName(currentUser.name ?? "");
          setEmail(currentUser.email ?? "");

          try {
            const personalFile = await databases.getDocument({
              databaseId: DATABASE_ID,
              collectionId: COLLECTION_ID,
              documentId: user.$id,
            });

            if (!active) return;

            setPhoneNumber(String(personalFile.phoneNo ?? ""));
            setDateOfBirth(String(personalFile.date_of_birth ?? ""));
            setPersonalFileExist(true);
          } catch {
            if (!active) return;

            setPhoneNumber("");
            setDateOfBirth("");
            setPersonalFileExist(false);
          }
        } catch (error) {
          console.log("Load information error:", error);
          Alert.alert(
            "Error",
            "Could not load your information."
          );
        } finally {
          if (active) setLoading(false);
        }
      };

      loadInformation();

      return () => {
        active = false;
      };
    }, [user?.$id])
  );

  {/*
    ********************when user click to SAVE***************************

    First check loggedin user, and data if it's in saving state, if true, 
    stop the code

    validate the data Type [email, phone, and DOB]

    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) = contains one or more 
    charcs [^\s@]+, must contain @, one or more charc, must contain . , one 
    or more charch it must be this format if not display alert error

    phoneNumber.replace(/[\s()-]/g, "") = remove or replace the spaces, ()
    & - from phone, if (cleanPhone && !/^\+?\d{7,15}$/.test(cleanPhone) if 
    phone_no is true and does not contain the Format define in validation 
    expression, throw error

    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dob ||
    date > today = DOB validation check, First , its a valid number/date that 
    JavaSrcipt recognzie it, DOB must have format 2004-03-10 as a dateIOSString, 
    slice(0, 10) method takes left part of string of date starting from index 
    0 till 9, this condition checks if the entered date is actually exist into 
    the calender, and date is not greater than  now or today date, if any of 
    these condition is true 'THROW AN ERROR'

  */}
  const saveInformation = async () => {
    if (!user?.$id || saving) return;

    // Validate full name
    if (!fullName.trim()) { // if Full name is empty or contain only spaces 
      Alert.alert("Invalid Name", "Please enter your full name.");
      return;
    }

    const cleanEmail = email.trim();

    if (
      !cleanEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      Alert.alert(
        "Invalid Email",
        "Please enter a valid email address."
      );
      return;
    }

    // Validate phone number
    const cleanPhone = phoneNumber.replace(/[\s()-]/g, "");

    if (
      cleanPhone &&
      !/^\+?\d{7,15}$/.test(cleanPhone)
    ) {
      Alert.alert(
        "Invalid Phone Number",
        "Enter a valid phone number with 7 to 15 digits."
      );
      return;
    }

    // Validate date of birth
    if (dateOfBirth.trim()) { 
      const dob = dateOfBirth.trim();

      if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
        Alert.alert(
          "Invalid Date",
          "Enter your date of birth as YYYY-MM-DD."
        );
        return;
      }

      const date = new Date(`${dob}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (isNaN(date.getTime()) || date > today) {
        Alert.alert(
          "Invalid Date",
          "Enter a valid date that is not in the future."
        );
        return;
      }
    }

    setSaving(true);

    try {
      const currentUser = await account.get();

      // Update name in Appwrite Authentication
      if (fullName.trim() !== currentUser.name) {
        await account.updateName({
          name: fullName.trim(),
        });
      }

      // Update email in Appwrite Authentication
      if (cleanEmail !== currentUser.email) {
        if (!currentPassword.trim()) {
          Alert.alert(
            "Password Required",
            "Enter your current password to change your email address."
          );
          return;
        }

        await account.updateEmail({
          email: cleanEmail,
          password: currentPassword,
        });
      }

      // Save phone number and date of birth in Appwrite
      const personalData = {
        user_id: user.$id,
        phoneNo: phoneNumber.trim(),
        date_of_birth: dateOfBirth.trim(),
      };

      if (personalFileExist) {
        await databases.updateDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTION_ID,
          documentId: user.$id,
          data: personalData,
        });
      } else {
        await databases.createDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTION_ID,
          documentId: user.$id,
          data: personalData,
        });

        setPersonalFileExist(true);
      }

      setCurrentPassword("");
      setIsEditing(false);

      Alert.alert(
        "Success",
        "Your information has been saved!",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.log("Save information error:", error);

      Alert.alert(
        "Error",
        "Could not save your information. Check your password, Appwrite permissions, and database attributes."
      );
    } finally {
      setSaving(false);
    }
  };

  // Check whether the email has changed
  const emailChanged = email.trim() !== (user?.email ?? email).trim();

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
        <CustomHeader title="Personal Information" />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingHorizontal: wp("5%"),
            paddingVertical: hp("2%"),
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          <ThemedText
            className="mb-6 opacity-70"
            style={{ marginBottom: hp("2.5%") }}
          >
            View and update your personal details.
          </ThemedText>

          {loading ? (
            <ThemedText>
              Loading your information...
            </ThemedText>
          ) : (
            <View>
              <ThemedText
                className="mb-2"
                style={{ color: theme.text, marginBottom: hp("1%") }}
              >
                Full Name
              </ThemedText>

              <ThemedTextInput
                value={fullName}
                onChangeText={setFullName}
                editable={isEditing}
                placeholder="Add full name"
                className="mb-5"
                style={{ marginBottom: hp("2%") }}
              />

              <ThemedText
                className="mb-2"
                style={{ color: theme.text, marginBottom: hp("1%") }}
              >
                Email Address
              </ThemedText>

              <ThemedTextInput
                value={email}
                onChangeText={setEmail}
                editable={isEditing}
                placeholder="Add email address"
                keyboardType="email-address"
                autoCapitalize="none"
                className="mb-5"
                style={{ marginBottom: hp("2%") }}
              />

              {isEditing && emailChanged && (
                <>
                  <ThemedText
                    className="mb-2"
                    style={{ marginBottom: hp("1%") }}
                  >
                    Current Password
                  </ThemedText>

                  <ThemedTextInput
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    editable={true}
                    secureTextEntry={true}
                    placeholder="Enter current password"
                    autoCapitalize="none"
                    className="mb-5"
                    style={{ marginBottom: hp("2%") }}
                  />
                </>
              )}

              <ThemedText
                className="mb-2"
                style={{ color: theme.text, marginBottom: hp("1%") }}
              >
                Phone Number
              </ThemedText>

              <ThemedTextInput
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                editable={isEditing}
                placeholder="Add phone number"
                keyboardType="phone-pad"
                className="mb-5"
                style={{ marginBottom: hp("2%") }}
              />

              <ThemedText
                className="mb-2"
                style={{ color: theme.text, marginBottom: hp("1%") }}
              >
                Date of Birth
              </ThemedText>

              <ThemedTextInput
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
                editable={isEditing}
                placeholder="YYYY-MM-DD"
                className="mb-5"
                style={{ marginBottom: hp("2%") }}
              />

              {!isEditing ? (
                <ThemedBtn
                  className="items-center rounded-[12px] py-4"
                  style={{
                    marginTop: hp("1.5%"),
                    paddingVertical: hp("1.8%"),
                    width: wp("100%"),
                    alignSelf: "center",
                  }}
                  onPress={() => setIsEditing(true)}
                >
                  <ThemedText
                    style={{
                      color: theme.surface,
                      fontWeight: "600",
                    }}
                  >
                    Edit Information
                  </ThemedText>
                </ThemedBtn>
              ) : (
                <View style={{ marginTop: hp("1.5%") }}>
                  <ThemedBtn
                    className="items-center rounded-[12px] py-4"
                    style={{
                      paddingVertical: hp("1.8%"),
                      width: wp("100%"),
                      alignSelf: "center",
                    }}
                    onPress={saveInformation}
                    disabled={saving}
                  >
                    <ThemedText
                      style={{
                        color: theme.surface,
                        fontWeight: "600",
                      }}
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </ThemedText>
                  </ThemedBtn>

                  <ThemedBtn
                    className="items-center rounded-[12px] py-4"
                    style={{
                      marginTop: hp("1.5%"),
                      paddingVertical: hp("1.8%"),
                      width: wp("100%"),
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      setIsEditing(false);
                      setCurrentPassword("");
                    }}
                    disabled={saving}
                  >
                    <ThemedText
                      style={{
                        color: theme.surface,
                        fontWeight: "600",
                      }}
                    >
                      Cancel
                    </ThemedText>
                  </ThemedBtn>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </ThemedView>
    </Animated.View>
    </>
  );
}