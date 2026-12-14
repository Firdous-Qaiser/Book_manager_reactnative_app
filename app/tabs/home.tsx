import React, { useState, useCallback } from "react";
import { useColorScheme, ImageBackground, ScrollView, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { router, useFocusEffect } from "expo-router";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import Readingbooks from "../screens/continueReading";
import RecentlyAdded from "../screens/recentlyAdded";
import dashboardBg from "../../assets/images/dashboardbg.jpg";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { useBook } from "../../hooks/useBook";
import type { Book } from "../../contexts/BookContext";

/*
  resizeMode: cover = Fill the entire area with image and crop whatever doesn't adjust.
  leading-[5] = Line height is 5.
  overflow-hidden = Any UI element going outside the card edges will be cut off.
  shadow-md = Apply shadow to the stat cards.
*/

export default function Home() {
  
  const colorScheme = useColorScheme() ?? "light";   // Get the current device colour scheme
  const theme = Colors[colorScheme];

  const [showAll, setShowAll] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  {/*
    useFocusEffect = means run this code everytime this page is in Focus or return 
    to Home tab
    useCallback() = Does not create a new Func whenever the code runs
    Increase setAnimationKey by 1 
  */}

  useFocusEffect(
    useCallback(() => {
      setAnimationKey((prev) => prev + 1);
    }, [])
  );

  // STATS calculations 
  const { calculateStreak, books } = useBook(); 
  const completedBooks = books.filter (
  (book) => book.status === "Completed"
);
  const steak = calculateStreak(books);
  
return (
    <>
      <StatusBar style="light" />

      <ScrollView
        className="flex-1"
        style={{
          backgroundColor: theme.background,
        }}
      >
        {/* ================= HEADER ================= */}

        {/*
          key=header-1: This makes react to treat the animation as a new component
          everytime 
          Fade-in = component gradually becomes visible ( opacity changes from 0 to 1)
          down = components starts slightly above its final position, and move down 
          to its place
          duration = animations takes 100ms to Finish 

          EXAMPLE

          First time when the animation runs:-
              header-1
              total-1
              completed-1
          when we retunr back to home tab then:-
              header-2
              total-2
              completed-2
        */}
        
        <Animated.View
          key={`header-${animationKey}`}
          entering={FadeInDown.delay(0).duration(600)}
        >
        <ImageBackground
          source={dashboardBg}
          style={{
            height: hp("35%"),
            width: wp("100%"),
          }}
          imageStyle={{
            resizeMode: "cover",
          }}
        >
          {/* DARK OVERLAY */}
          <ThemedView className="absolute bottom-0 left-0 right-0 top-0 bg-black/40" />

          {/* HEADER CONTENT */}
          <ThemedView
            safeArea
            className="flex-1"
            style={{
              paddingHorizontal: wp("5%"),
              paddingVertical: hp("3%"),
            }}
          >
            {/* GREETINGS */}
            <ThemedView>
              <Text
                className="text-[18px] font-extrabold"
                style={{
                  color: theme.surface,
                  marginTop: hp("8%"),
                  width: wp("100%"),
                }}
              >
                Good Morning,
              </Text>

              <Text
                className="text-[18px] font-extrabold"
                style={{
                  color: theme.surface,
                  marginTop: hp("0.25%"),
                }}
              >
                Firdous 👋
              </Text>

              <Text
                className="text-[13px] leading-5 font-semibold"
                style={{
                  color: theme.surface,
                  marginTop: hp("0.75%"),
                  lineHeight: hp("2.5%"),
                }}
              >
                Ready for another{"\n"}
                great reading session?
              </Text>
            </ThemedView>
          </ThemedView>
        </ImageBackground>
        </Animated.View>

        {/* ================= STATS ================= */}

        <ThemedView
          className="z-10 flex-row"
          style={{
            marginTop: hp("-5.5%"),
            gap: wp("1.3%"),
            paddingHorizontal: wp("2%"),
          }}
        >
          {/* ================= TOTAL BOOKS ================= */}

          <Animated.View
            key={`total-${animationKey}`}
            entering={FadeInDown.delay(150).duration(600)}
            style={{ flex: 1 }}
          >
          <ThemedView
            className="relative flex-1 overflow-hidden rounded-[18px] shadow-md"
            style={{
              height: hp("15%"),
              backgroundColor: theme.surface,
              padding: wp("3.5%"),
            }}
          >
            {/* TOP ICON */}
            <ThemedView
              className="items-center justify-center rounded-full"
              style={{
                height: hp("3%"),
                width: wp("6%"),
                marginBottom: hp("1%"),
                backgroundColor: theme.primary,
              }}
            >
              <Ionicons
                name="book"
                size={16}
                color={theme.surface}
              />
            </ThemedView>

            {/* TITLE */}
            <ThemedText
              title
              className="text-[14px]"
            >
              Total Books
            </ThemedText>

            {/* VALUE */}
            <ThemedText
              title
              className="text-[20px]"
              style={{
                marginTop: hp("0.3%"),
              }}
            >
              {books.length}
            </ThemedText>

            {/* BOTTOM ICON */}
            <ThemedView
              className="absolute"
              style={{
                bottom: hp("1.2%"),
                right: wp("2.5%"),
              }}
            >
              <Ionicons
                name="book-outline"
                size={28}
                color={theme.primary}
              />
            </ThemedView>
          </ThemedView>
          </Animated.View>

          {/* ================= COMPLETED ================= */}

          <Animated.View
            key={`completed-${animationKey}`}
            entering={FadeInDown.delay(300).duration(600)}
            style={{ flex: 1 }}
          >
          <ThemedView
            className="relative flex-1 overflow-hidden rounded-[18px] shadow-md"
            style={{
              height: hp("15%"),
              backgroundColor: theme.surface,
              padding: wp("3.5%"),
            }}
          >
            {/* TOP ICON */}
            <ThemedView
              className="items-center justify-center rounded-full"
              style={{
                height: hp("3%"),
                width: wp("6%"),
                marginBottom: hp("1%"),
                backgroundColor: theme.success,
              }}
            >
              <Ionicons
                name="checkmark"
                size={16}
                color={theme.surface}
              />
            </ThemedView>

            {/* TITLE */}
            <ThemedText
              title
              className="text-[14px]"
            >
              Completed
            </ThemedText>

            {/* VALUE */}
            <ThemedText
              title
              className="text-[20px]"
              style={{
                marginTop: hp("0.3%"),
              }}
            >
              {completedBooks.length}
            </ThemedText>

            {/* BOTTOM ICON */}
            <ThemedView
              className="absolute"
              style={{
                bottom: hp("1.2%"),
                right: wp("2.5%"),
              }}
            >
              <MaterialCommunityIcons
                name="bookshelf"
                size={28}
                color={theme.success}
              />
            </ThemedView>
          </ThemedView>
          </Animated.View>

          {/* ================= STREAK ================= */}

          <Animated.View
            key={`streak-${animationKey}`}
            entering={FadeInDown.delay(450).duration(600)}
            style={{ flex: 1 }}
          >
          <ThemedView
            className="relative flex-1 overflow-hidden rounded-[18px] shadow-md"
            style={{
              height: hp("15%"),
              backgroundColor: theme.surface,
              padding: wp("3.5%"),
            }}
          >
            {/* TOP ICON */}
            <ThemedView
              className="items-center justify-center rounded-full"
              style={{
                height: hp("3%"),
                width: wp("6%"),
                marginBottom: hp("1%"),
                backgroundColor: theme.primary,
              }}
            >
              <Ionicons
                name="flame"
                size={16}
                color={theme.surface}
              />
            </ThemedView>

            {/* TITLE */}
            <ThemedText
              title
              className="text-[14px]"
              style={{
                color: theme.text,
              }}
            >
              Streak
            </ThemedText>

            {/* VALUE */}
            <ThemedText
              title
              className="text-[20px]"
              style={{
                marginTop: hp("0.3%"),
              }}
            >
              {steak}
            </ThemedText>

            {/* BOTTOM ICON */}
            <ThemedView
              className="absolute"
              style={{
                bottom: hp("1.2%"),
                right: wp("2.5%"),
              }}
            >
              <Ionicons
                name="flame"
                size={28}
                color={theme.primary}
              />
            </ThemedView>
          </ThemedView>
          </Animated.View>

        </ThemedView>

        {/* ================= CONTINUE READING ================= */}

        <Animated.View
          key={`reading-${animationKey}`}
          entering={FadeInDown.delay(600).duration(600)}
        >
        <Readingbooks
          colors={theme}
          showAll={showAll}
          onSeeAllPress={() => {
            setShowAll(!showAll);
          }}
        />
        </Animated.View>

        {/* ================= RECENTLY ADDED ================= */}

        <Animated.View
          key={`recent-${animationKey}`}
          entering={FadeInDown.delay(750).duration(600)}
        >
        <RecentlyAdded
          colors={theme}
        />
        </Animated.View>

        {/* ================= ADD NEW BOOK ================= */}
        <ThemedView
          style={{
            paddingHorizontal: wp("5%"),
            paddingBottom: hp("3%"),
            paddingTop: hp("0.6%"),
          }}
        >
        </ThemedView>
      </ScrollView>
    </>
  );
}
