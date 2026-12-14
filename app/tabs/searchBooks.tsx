import React, { useState, useEffect, useCallback } from "react";
import { TextInput, useColorScheme, Image, Alert, TouchableOpacity, Linking, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect } from "expo-router";
import { Colors } from "../../constants/colors";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedBtn from "../../components/ThemedBtn";
import ThemedLoader from "../../components/ThemedLoader";
import { useBook } from "../../hooks/useBook";
import CustomHeader from "../../components/customHeader";

// ADDED: Reanimated imports
import Animated, { FadeInDown } from "react-native-reanimated";

/*
  ===============================================================
  GOOGLE BOOKS API

  1. User enters a book title.
  2. Wait 500 milliseconds after the user stops typing.
  3. Search Google Books if there are at least 3 characters.
  4. Display a maximum of 5 books.
  5. User selects a book.
  6. User can add the book to their Appwrite library.

  The debounce prevents unnecessary API requests.
*/

type Book = {
  id: string;
  title: string;
  author: string;
  image: string | null;
  rating: number | null;
  access: string | null;
  bookLink: string | null;
  totalPages: number | null;
  description: string | null;
};

export default function SearchBooks() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [showResults, setShowResults] = useState(true);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);

  // ADDED: Animation key to replay animations whenever Search is focused
  const [animationKey, setAnimationKey] = useState(0);

  // ADDED: Increase animation key whenever user opens or returns to Search
  useFocusEffect(
    useCallback(() => {
      setAnimationKey((prev) => prev + 1);
    }, [])
  );

  const { books, createBook } = useBook();

  {/*
  ===============================================================
                    SEARCH GOOGLE BOOKS API
  ===============================================================
  */}

  useEffect(() => {
    const searchValue = searchText.trim();

    // Do not search if the user enters fewer than 3 characters.
    if (searchValue.length < 3) {
      setResults([]);
      setLoading(false);
      return;
    }

    {/*
       cancelled = false = input search does not changes
       cancelled = true = input search changes before the old search result 

       User does not cancel the request exp# type 'HARRY' and wait for 
       results instead of typing potter
    */}
    let cancelled = false;

    {/* wait for 500ms until the user stops typing */}
    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const apiKey =
          process.env.EXPO_PUBLIC_GOOGLE_BOOK_APP_ID;

        {/*
           First check, if the key exists, then add it to the URL.
           encodeURLComponent: means encode = convert into URI 
           Uniform resource identifier ( a web address )
          
                 Make the text safe to put inside URL
                     EXP# Harry%20Potter 
        */}
        const keyPart = apiKey
          ? `&key=${encodeURIComponent(apiKey)}`
          : "";

        const url =
          `https://www.googleapis.com/books/v1/volumes` +
          `?q=${encodeURIComponent(searchValue)}` +
          `&maxResults=10${keyPart}`;

        // Send the request to Google Books.
        const response = await fetch(url);

        {/*
           check if the request failed, and safely tries to read error details 
           without crashing if the details cannot be read.

          EXP:=
           response.json() works, then read error details send by google API
           response.json() fails, then run catch(() => null), and return null
           instead of crashing
        */}

        if (!response.ok) {
          const error = await response.json().catch(() => null);

          const message =
            error?.error?.message ?? "Something went wrong.";

          console.log("Google Books API Error:", {
            status: response.status,
            message,
          });

          if (!cancelled) {
            setResults([]);
          }
          return;
        }

        // Convert the JSON response into JavaScript data.
        const data = await response.json();

        // Placing the book one by one deatils into foundbooks[] array
        const foundBooks: Book[] = (data.items || []).map(
          (book: any) => ({
            id: book.id,
            title: book.volumeInfo?.title || "Unknown Title",

            author:
              book.volumeInfo?.authors &&
              book.volumeInfo.authors.length > 0
                ? book.volumeInfo.authors[0]
                : "Unknown Author",

            image:
              book.volumeInfo?.imageLinks?.thumbnail || null,

            rating:
              book.volumeInfo?.averageRating ?? null,

            access:
              book.accessInfo?.viewability ?? null,

            bookLink:
              book.volumeInfo?.infoLink ?? null,

            totalPages:
              book.volumeInfo?.pageCount ?? null,

            description:
              book.volumeInfo?.description ?? null,
          })
        );

        {/* Display books if the request is not cancel by user */}
        if (!cancelled) {
          setResults(foundBooks);
        }
      } catch (error) {
        // Handle network errors and other unexpected errors.
        if (!cancelled) {
          console.log("Google Books API Error:", error);
          setResults([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 500);

    {/* 
       clear timer and set cancellation to true, when the search text 
       changes or the screen unmounts 
    */}
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchText]);

  // ===============================================================
  // SELECT A BOOK
  // ===============================================================

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
    setSearchText("");
    setResults([]);
    setShowResults(false);
  };

  // ===============================================================
  // ADD BOOK TO APPWRITE LIBRARY
  // ===============================================================

  const handleAddToLibrary = async (book: Book) => {
    // Check whether the book is already in the library.
    const alreadyAdded = books.some(
      (libraryBook: { title: string }) =>
        libraryBook.title === book.title
    );

    if (alreadyAdded) {
      Alert.alert(
        "Already in Library",
        `${book.title} is already in your Library.`
      );
      return;
    }

    try {
      const libraryBook = {
        ...book,
        status: "Want to Read" as const,
        lastOpened: null,
        sessions: 0,
      };

      await createBook(libraryBook);

      Alert.alert(
        "Added",
        `${book.title} has been added to your Library.`
      );
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "Could not add the book."
      );
    }
  };

  // ===============================================================
  // SCREEN UI
  // ===============================================================

  return (
    <>
      <StatusBar style="dark" />

      <ThemedView safeArea className="flex-1">
        <CustomHeader title="Search" />

        <ThemedView
          className="flex-1"
          style={{
            paddingHorizontal: wp("5%"),
            paddingVertical: hp("2.5%"),
          }}
        >
          {/* SEARCH INPUT */}

          <Animated.View
            key={`search-${animationKey}`}
            entering={FadeInDown.delay(0).duration(600)}
          >
          <ThemedView className="flex-row items-center">
            <TextInput
              className="flex-1 rounded-xl border text-[15px]"
              style={{
                height: hp("6%"),
                paddingHorizontal: wp("4%"),
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.text,
              }}
              placeholder="Search Books"
              placeholderTextColor={theme.textSecondary}
              value={searchText}
              onChangeText={(text) => {
                setSearchText(text);
                setSelectedBook(null);
                setShowResults(true);
              }}
            />
          </ThemedView>
          </Animated.View>

          {/* LOADING INDICATOR */}

          {loading && (
            <Animated.View
              key={`loading-${animationKey}`}
              entering={FadeInDown.delay(150).duration(600)}
            >
              <ThemedLoader />
            </Animated.View>
          )}

          {/* SEARCH RESULTS DROPDOWN */}

          {showResults &&
            !loading &&
            results.length > 0 && (
              <Animated.View
                key={`results-${animationKey}`}
                entering={FadeInDown.delay(250).duration(600)}
              >
              <ThemedView
                className="mt-2 rounded-xl border"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                }}
              >
                <ScrollView
                  style={{
                    maxHeight: hp("60%"),
                  }}
                  nestedScrollEnabled
                  showsVerticalScrollIndicator={false}
                >
                  {results.map((book) => (
                    <TouchableOpacity
                      key={book.id}
                      onPress={() => handleSelectBook(book)}
                      className="border-b"
                      style={{
                        paddingHorizontal: wp("4%"),
                        paddingVertical: hp("1.5%"),
                        borderBottomColor: theme.border,
                      }}
                    >
                      <ThemedText
                        title
                        className="text-[15px]"
                        numberOfLines={1}
                      >
                        {book.title}
                      </ThemedText>

                      <ThemedText
                        className="mt-1 text-[13px]"
                        numberOfLines={1}
                      >
                        {book.author}
                      </ThemedText>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </ThemedView>
              </Animated.View>
            )}

          {/* SELECTED BOOK */}

          {selectedBook && (
            <Animated.View
              key={`selected-${animationKey}`}
              entering={FadeInDown.delay(300).duration(600)}
            >
            <ThemedView
              style={{
                marginTop: hp("4%"),
              }}
            >
              <ThemedText
                title
                className="mb-4 text-xl"
              >
                Results
              </ThemedText>

              <ThemedView
                className="mb-4 flex-row items-center rounded-xl border"
                style={{
                  padding: wp("4.5%"),
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                }}
              >
                {/* BOOK IMAGE */}

                {selectedBook.image ? (
                  <Image
                    source={{ uri: selectedBook.image }}
                    resizeMode="cover"
                    style={{
                      height: hp("19%"),
                      width: wp("25%"),
                      borderRadius: wp("2%"),
                    }}
                  />
                ) : (
                  <ThemedView
                    className="items-center justify-center rounded-lg"
                    style={{
                      height: hp("19%"),
                      width: wp("25%"),
                      backgroundColor: theme.background,
                    }}
                  >
                    <ThemedText className="text-center text-[12px]">
                      No Image
                    </ThemedText>
                  </ThemedView>
                )}

                {/* BOOK INFORMATION */}

                <ThemedView
                  className="flex-1"
                  style={{
                    marginLeft: wp("5%"),
                  }}
                >
                  <ThemedText
                    title
                    className="mb-1 text-lg"
                    numberOfLines={2}
                  >
                    {selectedBook.title}
                  </ThemedText>

                  <ThemedText className="mb-4 text-[15px]">
                    {selectedBook.author}
                  </ThemedText>

                  {/* RATING */}

                  {selectedBook.rating !== null && (
                    <ThemedText
                      className="mb-4 text-[14px]"
                      style={{ color: theme.star }}
                    >
                      {Array.from(
                        { length: 5 },
                        (_, index) => {
                          const starNumber = index + 1;
                          const rating = selectedBook.rating ?? 0;

                          if (rating >= starNumber) {
                            return "★";
                          }

                          if (rating >= starNumber - 0.5) {
                            return "½";
                          }

                          return "☆";
                        }
                      ).join("")}

                      {" "}
                      {selectedBook.rating}
                    </ThemedText>
                  )}

                  {/* TOTAL PAGES */}

                  {selectedBook.totalPages !== null && (
                    <ThemedText className="mb-4 text-[13px]">
                      Pages: {selectedBook.totalPages}
                    </ThemedText>
                  )}

                  {/* DESCRIPTION */}

                  {selectedBook.description && (
                    <ThemedText
                      className="mb-4 text-[13px]"
                      numberOfLines={4}
                    >
                      {selectedBook.description}
                    </ThemedText>
                  )}

                  {/* BOOK LINK */}

                  {selectedBook.bookLink && (
                    <TouchableOpacity
                      onPress={() => {
                        const link = selectedBook.bookLink;

                        if (link) {
                          Linking.openURL(link).catch(() => {
                            Alert.alert(
                              "Error",
                              "Could not open the book link."
                            );
                          });
                        }
                      }}
                    >
                      <ThemedText
                        title
                        className="mb-4 text-[15px] underline"
                        style={{ color: theme.primary }}
                      >
                        Read Online
                      </ThemedText>
                    </TouchableOpacity>
                  )}

                  {/* ACCESS */}

                  {selectedBook.access && (
                    <ThemedText className="mb-4 text-[13px]">
                      Access: {selectedBook.access}
                    </ThemedText>
                  )}

                  {/* ADD TO LIBRARY */}

                  <ThemedBtn
                    className="self-start rounded-lg"
                    style={{
                      paddingHorizontal: wp("3%"),
                      paddingVertical: hp("1.2%"),
                    }}
                    onPress={() =>
                      handleAddToLibrary(selectedBook)
                    }
                  >
                    <ThemedText
                      title
                      className="text-[12px]"
                      style={{ color: theme.surface }}
                    >
                      Add To Library
                    </ThemedText>
                  </ThemedBtn>
                </ThemedView>
              </ThemedView>
            </ThemedView>
            </Animated.View>
          )}
        </ThemedView>
      </ThemedView>
    </>
  );
}
