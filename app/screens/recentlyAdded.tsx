import React, { useEffect } from "react";
import { Image, TouchableOpacity } from "react-native";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { useBook } from "../../hooks/useBook";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "../../hooks/useUser";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

type RecentlyAddedProps = {
  colors: any;
};

{/* 
  Invoke FetchBooks and books Functions using custom hook. 
  Creates a copy of books [...books] and runs reverse(). 


  It could be possible that a user have not create any 
  book OR Less than 3 books, so for that reason, I use
  Array.from() method that creates an array with Three
  empty positions.
*/}

export default function RecentlyAdded({ colors }: RecentlyAddedProps) {
  const { books, fetchBooks } = useBook();
  const { user } = useUser();

  useEffect(() => {
    fetchBooks();
  }, [user]);

  // Get the latest 3 books
  const recentlyAddedBooks = [...books].reverse().slice(0, 3);

  return (
    <ThemedView
      style={{
        paddingHorizontal: wp("5%"),
        paddingTop: hp("2%"),
        paddingBottom: hp("4%"),
      }}
    >

      {/* HEADER */}
      <ThemedView
        className="mb-[15px] flex-row items-center justify-between"
        style={{ marginBottom: hp("1.8%") }}
      >

        <ThemedText
          title
          className="text-[18px]"
        >
          Recently added
        </ThemedText>

        <TouchableOpacity>
          <ThemedText
            title
            className="text-[14px]"
            style={{ color: colors.primary }}
          >
            View all
          </ThemedText>
        </TouchableOpacity>

      </ThemedView>

      {/* BOOKS */}
      <ThemedView
        className="flex-row justify-center shadow-md"
        style={{
          backgroundColor: colors.surface,
          padding: wp("4%"),
        }}
      >
        {Array.from({ length: 3 }).map((_, index) => {
          const book = recentlyAddedBooks[index];
          return (
            <TouchableOpacity
              key={index}
              className="items-center"
              activeOpacity={0.7}
              style={{ marginHorizontal: wp("1%") }}
            >
              {/* Adding Books */}
              {book ? (
                book.image ? (
                  <Image
                    source={{ uri: book.image }}
                    style={{
                      width: wp("23%"),
                      aspectRatio: 0.69,
                      borderRadius: wp("2%"),
                    }}
                  />
                ) : (
                  <ThemedView
                    className="items-center justify-center rounded-[8px]"
                    style={{
                      width: wp("23%"),
                      aspectRatio: 0.69,
                    }}
                  >
                    <Ionicons
                      name="image-outline"
                      size={30}
                      color="gray"
                    />
                    <ThemedText
                      className="text-[12px] text-center"
                      style={{ marginTop: hp("0.6%") }}
                    >
                      Image unavailable
                    </ThemedText>
                  </ThemedView>
                )
              ) : (
                <ThemedView
                  className="items-center justify-center rounded-[8px]"
                  style={{
                    width: wp("23%"),
                    aspectRatio: 0.69,
                  }}
                >
                  <Ionicons
                    name="book-outline"
                    size={30}
                    color="gray"
                  />
                  <ThemedText className="text-[12px]">
                    No books added
                  </ThemedText>
                </ThemedView>
              )}
              {/* TITLE */}
              {book && (
                <ThemedText
                  title
                  className="text-center text-[11px]"
                  style={{
                    marginTop: hp("1.2%"),
                    width: wp("27%"),
                  }}
                  numberOfLines={2}
                >
                  {book.title}
                </ThemedText>
              )}
            </TouchableOpacity>
          );
        })}
      </ThemedView>
    </ThemedView>
  );
}