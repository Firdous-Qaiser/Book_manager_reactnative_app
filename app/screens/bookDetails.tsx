import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View, Text, Image, TouchableOpacity, ScrollView, useColorScheme, Linking, Modal, AppState} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router } from "expo-router";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { Colors } from "../../constants/colors";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { useBook } from "../../hooks/useBook";
import CustomHeader from "../../components/customHeader";

{/*
  useLocalSearchParams:= A Expo router Func that received params passed 
  to current screen by navigation.

  min-h-[70px] = Means that row is 70px tall

  max-w-[55%] = The Book title contains 55% of row width

*/}
export default function BookDetails() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  const [isFavorite, setIsFavorite] = useState(false);
  const [openedLink, setOpenedLink] = useState(false);
  const [completeModal, setCompleteModal] = useState(false);

  // custom Hooks
  const { books, openBook, completedBooks } = useBook();

  {/*
    AppState = detects when the app state has changed to
    check if the app is at active state not in backgroud 
      once click to link.
    Unsubscribe to event, and calls this effect everytime 
    whenever the app state chsanges so that Listener Listen 
    to latest event.
  */}

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextState) => {
        if (nextState === "active" && openedLink) {
          setOpenedLink(false);
          setCompleteModal(true);
        }
      }
    );
    return () => {
      subscription.remove();
    };
  }, [openedLink]);

  // Find the selected book
  const book = books.find(
    (item) => item.id === bookId
  );

  // Book not found
  if (!book) {
    return (
      <ThemedView
        safeArea
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: theme.background }}
      >
        <ThemedText
          title
          className="text-[15px]"
        >
          Book not found
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <ThemedView
        safeArea
        className="flex-1"
        style={{ backgroundColor: theme.background }}
      >

        {/* ================= HEADER ================= */}

        <ThemedView>
          <CustomHeader title='Book Details' />
        </ThemedView>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: wp("3%"),
            paddingBottom: hp("4%"),
          }}
        >

          {/* ================= BOOK IMAGE ================= */}

          <View
            className="items-center"
            style={{ marginTop: hp("2.5%") }}
          >

            <Image
              source={book.image ? { uri: book.image } : undefined}
              resizeMode="cover"
              style={{
                height: hp("25%"),
                width: wp("32%"),
                borderRadius: 12,
              }}
            />

          </View>

          {/* ================================================= */}
          {/* ================= BOOK DETAILS ================== */}
          {/* ================================================= */}

          <ThemedView
            className="overflow-hidden"
            style={{
              marginTop: hp("4%"),
              backgroundColor: theme.background,
              borderColor: theme.border,
              borderWidth: 1,
            }}
          >

            {/* ================= TITLE ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("9%"),
                paddingHorizontal: wp("5%"),
                borderBottomWidth: 1,
                borderBottomColor: theme.border,
              }}
            >

              <Ionicons
                name="book-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Title
              </ThemedText>

              <ThemedText
                title
                className="ml-auto text-right text-[14px] font-semibold"
                style={{ maxWidth: wp("55%") }}
                numberOfLines={1}
              >
                {book.title}
              </ThemedText>

            </ThemedView>

            {/* ================= AUTHOR ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("9%"),
                paddingHorizontal: wp("5%"),
                borderBottomWidth: 1,
                borderBottomColor: theme.border,
              }}
            >

              <Ionicons
                name="person-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Author
              </ThemedText>

              <ThemedText
                title
                className="ml-auto text-right text-[14px] font-semibold"
                style={{ maxWidth: wp("55%") }}
                numberOfLines={1}
              >
                {book.author}
              </ThemedText>

            </ThemedView>

            {/* ================= PAGES ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("9%"),
                paddingHorizontal: wp("5%"),
                borderBottomWidth: 1,
                borderBottomColor: theme.border,
              }}
            >

              <Ionicons
                name="document-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Pages
              </ThemedText>

              <ThemedText
                title
                className="ml-auto text-right text-[14px] font-semibold"
              >
                {book.totalPages ?? 'Not available'}
              </ThemedText>

            </ThemedView>

            {/* ================= DESCRIPTION ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("18%"),
                paddingHorizontal: wp("5%"),
              }}
            >

              <Ionicons
                name="create-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Description
              </ThemedText>

              <ThemedText
                title
                className="ml-auto text-right text-[14px] leading-[21px]"
                style={{ maxWidth: wp("55%") }}
                numberOfLines={5}
              >
                {book.description ?? 'No description available'}
              </ThemedText>

            </ThemedView>

          </ThemedView>

          <ThemedView
            className="overflow-hidden"
            style={{
              marginTop: hp("3.5%"),
              backgroundColor: theme.background,
              borderColor: theme.border,
              borderWidth: 1,
            }}
          >

            {/* ================= LAST OPENED ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("9%"),
                paddingHorizontal: wp("5%"),
                borderBottomWidth: 1,
                borderBottomColor: theme.border,
              }}
            >

              <Ionicons
                name="calendar-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Last Opened
              </ThemedText>

              <ThemedText
                title
                className="ml-auto text-right text-[14px] font-semibold"
              >
                {book.lastOpened ?
                  new Date(book.lastOpened).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                  : "Not opened yet"}
              </ThemedText>

            </ThemedView>

            {/* ================= SESSIONS ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("9%"),
                paddingHorizontal: wp("5%"),
                borderBottomWidth: 1,
                borderBottomColor: theme.border,
              }}
            >

              <Ionicons
                name="time-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Sessions
              </ThemedText>

              <ThemedText
                title
                className="ml-auto text-right text-[14px] font-semibold"
              >
                {book.sessions}
              </ThemedText>

            </ThemedView>

            {/* ================= FAVORITE ================= */}

            <ThemedView
              className="flex-row items-center"
              style={{
                minHeight: hp("9%"),
                paddingHorizontal: wp("5%"),
              }}
            >

              <Ionicons
                name="heart-outline"
                size={22}
                color={theme.primary}
              />

              <ThemedText
                className="text-[14px]"
                style={{ marginLeft: wp("5%") }}
              >
                Favorite
              </ThemedText>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setIsFavorite(!isFavorite)}
                className="ml-auto items-center justify-center"
                style={{
                  height: hp("5%"),
                  width: wp("11%"),
                }}
              >
                <Ionicons
                  name={isFavorite ? "heart" : "heart-outline"}
                  size={24}
                  color={
                    isFavorite
                      ? "red"
                      : theme.textSecondary
                  }
                />
              </TouchableOpacity>

            </ThemedView>

          </ThemedView>

          {/* ================================================= */}
          {/* ================= READ ONLINE =================== */}
          {/* ================================================= */}

          <TouchableOpacity
            activeOpacity={0.8}
            className="flex-row items-center justify-center rounded-[15px]"
            style={{
              marginTop: hp("3%"),
              height: hp("6.5%"),
              backgroundColor: theme.primary,
            }}
            onPress={async () => {
              await openBook(book.id, "Reading");
              if (book.bookLink) {
                setOpenedLink(true);
                Linking.openURL(book.bookLink);
              }
            }}
          >

            <Ionicons
              name="book-outline"
              size={24}
              color={theme.background}
            />

            <ThemedText
              className="ml-3 text-[15px] font-semibold"
              style={{ color: theme.background }}
            >
              Read Online
            </ThemedText>

          </TouchableOpacity>

          {/*
            control weather the modal is visible or hide.
            Means that the modal background is transparent.
            control the modal appearance.
            Means what the modal will do when user request to close or press 
            back btn.
          */}

          <Modal
            visible={completeModal}
            transparent
            animationType="fade"
            onRequestClose={() => setCompleteModal(false)}
          >

            <View className="flex-1 items-center justify-center bg-black/50">

              <View
                className="rounded-2xl"
                style={{
                  width: wp("85%"),
                  padding: wp("6%"),
                  backgroundColor: theme.surface,
                }}
              >
                <ThemedText
                  title
                  className="mb-2 text-[18px]"
                >
                  Finished reading?
                </ThemedText>

                <ThemedText className="mb-6 text-[14px]">
                  Have you finished reading this book?
                </ThemedText>

                <TouchableOpacity
                  className="mb-3 items-center justify-center rounded-xl border"
                  style={{
                    height: hp("6%"),
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  }}
                  onPress={() => setCompleteModal(false)}
                >
                  <ThemedText
                    title
                    className="text-[15px]"
                    style={{
                      color: '#000'
                    }}
                  >
                    Not yet
                  </ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                  className="items-center justify-center rounded-xl"
                  style={{
                    height: hp("6%"),
                    backgroundColor: theme.success,
                  }}
                  onPress={async () => {
                    await completedBooks(book.id, "Completed");
                    setCompleteModal(false);
                  }}
                >
                  <ThemedText
                    title
                    className="text-[15px] font-semibold"
                    style={{
                      color: '#fff'
                    }}
                  >
                    Mark as completed
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </ScrollView>
      </ThemedView>
    </>
  );
}