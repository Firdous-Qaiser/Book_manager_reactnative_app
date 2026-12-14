import React, { useEffect } from "react";
import { Image, TouchableOpacity, ScrollView, Linking } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { useBook } from "../../hooks/useBook";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "../../hooks/useUser";

/*
  {IMPORTANT POINTS}

  This component gets the books directly from useBook().

  show books with: status === "Reading"

  The books are sorted by $createdAt.

  The newest Reading book comes first.

  readingBooks[0] = most recently created Reading book
  readingBooks.slice(1) = all other Reading books
*/

type ReadingbookProps = {
  colors: any;
  showAll: boolean;
  onSeeAllPress?: () => void;
};

export default function Readingbooks({
  colors,
  showAll,
  onSeeAllPress,
}: ReadingbookProps) {
  const { books, fetchBooks } = useBook();
  const { user } = useUser();

  // Fetch books from Appwrite
  useEffect(() => {
    fetchBooks();
  }, [user]);

  {/*
                        IMPORTANT POINTS 
      sort(): Arrange reading books from newest added to oldest added 

      SAMPLE EXAMPLE:

      a = one book
      b = second book

      lastOpened: date/time when book status were updated

      getTime(); convert data/time string into number that
      JavaScript can use to compare

      b-a = If result is positive, JavaScript puts b before a

  */}
  const readingBooks = [...books]
    .filter((book) => book.status === "Reading")
    .sort(
      (a, b) =>
        new Date(b.lastOpened || 0).getTime() -
        new Date(a.lastOpened || 0).getTime()
    );

  // Most recently created Reading book
  const currentBook = readingBooks[0];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: wp("5%"),
        paddingTop: hp("2%"),
        paddingBottom: 0,
      }}
    >
      {/* ================= CONTINUE READING HEADER ================= */}
      <ThemedView
        className="flex-row items-center justify-between"
        style={{ marginBottom: hp("1.8%") }}
      >
        <ThemedText
          title
          className="text-[18px]"
        >
          Continue Reading
        </ThemedText>

        <TouchableOpacity onPress={onSeeAllPress}>
          <ThemedText
            className="text-[14px]"
            style={{ color: colors.primary }}
          >
            {showAll ? "Show Less" : "View all"}
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* ================= CURRENT BOOK ================= */}
      {currentBook && (
        <ThemedView
          className="flex-row shadow-md"
          style={{
            marginBottom: hp("1.8%"),
            padding: wp("4%"),
            backgroundColor: colors.surface,
          }}
        >
          {/* BOOK IMAGE */}
          {currentBook.image ? (
            <Image
              source={{ uri: currentBook.image }}
              resizeMode="cover"
              style={{
                width: wp("35%"),
                aspectRatio: 0.69,
                borderRadius: 8,
              }}
            />
          ) : (
            <ThemedView
              className="items-center justify-center rounded-[8px]"
              style={{
                width: wp("35%"),
                aspectRatio: 0.69,
              }}
            >
              <Ionicons
                name="image-outline"
                size={30}
                color="gray"
              />
              <ThemedText
                className="text-center text-[12px]"
                style={{ marginTop: hp("0.6%") }}
              >
                Image unavailable
              </ThemedText>
            </ThemedView>
          )}

          {/* BOOK INFORMATION */}
          <ThemedView
            className="mt-[2px] flex-1"
            style={{ marginLeft: wp("4%") }}
          >
            {/* TITLE */}
            <ThemedText
              title
              className="text-[17px]"
              numberOfLines={2}
            >
              {currentBook.title}
            </ThemedText>

            {/* AUTHOR */}
            <ThemedText
              className="text-[13px]"
              style={{ marginTop: hp("0.5%") }}
            >
              {currentBook.author}
            </ThemedText>

            {/* LAST OPENED */}

            {/*
                          IMPORTANT POINTS

                Calling toLocaleString() Date/Time Func

                tolocaleString() = store data/time into human readable
                  Instead: { 2026-09-24T09:30:00.000Z }
                  Store: { 24 Sept 2026, 10:30 am }

                en-GB = its a UK style data/time, show day, Short month, year, 
                then display time with 12 hours clock 

                12 Hours clock: starts from 1 to 12


            */}
            <ThemedText
              className="text-[12px]"
              style={{ marginTop: hp("1%") }}
            >
              Last Opened: {" "}
              {currentBook.lastOpened
                ? new Date(currentBook.lastOpened).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                : "Not opened yet"}
            </ThemedText>

            {/* SESSIONS */}
            <ThemedText
              className="text-[12px]"
              style={{ marginTop: hp("1%") }}
            >
              Sessions: {currentBook.sessions}
            </ThemedText>

            <TouchableOpacity
              className="self-start rounded-[8px]"
              style={{
                marginTop: hp("1.5%"),
                paddingHorizontal: wp("3%"),
                paddingVertical: hp("1%"),
                backgroundColor: '#FB923C',
              }}
              onPress={() => {
                if(currentBook.bookLink) {
                  Linking.openURL(currentBook.bookLink) 
                }
              }}
            >
              <ThemedText
                title
                className="text-[12px]"
                style={{ color: colors.surface }}
              >
                Read Online
              </ThemedText>
            </TouchableOpacity>

          </ThemedView>
        </ThemedView>
      )}

      {/* ================= ALL OTHER BOOKS ================= */}
      {showAll &&
        readingBooks.slice(1).map((item) => (
          <ThemedView
            key={item.id}
            className="flex-row shadow-md"
            style={{
              marginBottom: hp("1.8%"),
              padding: wp("4%"),
              backgroundColor: colors.surface,
            }}
          >
            {/* BOOK IMAGE */}
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                resizeMode="cover"
                style={{
                  width: wp("35%"),
                  aspectRatio: 0.69,
                  borderRadius: 8,
                }}
              />
            ) : (
              <ThemedView
                className="items-center justify-center rounded-[8px]"
                style={{
                  width: wp("35%"),
                  aspectRatio: 0.69,
                }}
              >
                <Ionicons
                  name="image-outline"
                  size={30}
                  color="gray"
                />

                <ThemedText
                  className="text-center text-[12px]"
                  style={{ marginTop: hp("0.6%") }}
                >
                  Image unavailable
                </ThemedText>
              </ThemedView>
            )}

            {/* BOOK INFORMATION */}
            <ThemedView
              className="mt-[2px] flex-1"
              style={{ marginLeft: wp("4%") }}
            >

              {/* TITLE */}
              <ThemedText
                title
                className="text-[17px]"
                numberOfLines={2}
              >
                {item.title}
              </ThemedText>

              {/* AUTHOR */}
              <ThemedText
                className="text-[13px]"
                style={{ marginTop: hp("0.5%") }}
              >
                {item.author}
              </ThemedText>

              {/* LAST OPENED */}
              <ThemedText
                className="text-[12px]"
                style={{ marginTop: hp("1%") }}
              >
                Last Opened: {" "}
                {item.lastOpened
                  ? new Date(item.lastOpened).toLocaleString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })
                  : "Not opened yet"}
              </ThemedText>

              {/* SESSIONS */}
              <ThemedText
                className="text-[12px]"
                style={{ marginTop: hp("1%") }}
              >
                Sessions: {item.sessions}
              </ThemedText>

              <TouchableOpacity
                className="self-start rounded-[8px]"
                style={{
                  marginTop: hp("1.5%"),
                  paddingHorizontal: wp("3%"),
                  paddingVertical: hp("1%"),
                  backgroundColor: '#FB923C',
                }}
                onPress={() => {
                  if(item.bookLink) {
                    Linking.openURL(item.bookLink) 
                  }
                }}
              >
                <ThemedText
                  title
                  className="text-[12px]"
                  style={{ color: colors.surface }}
                >
                  Read Online
                </ThemedText>
              </TouchableOpacity>

            </ThemedView>
          </ThemedView>
        ))}
    </ScrollView>
  );
}