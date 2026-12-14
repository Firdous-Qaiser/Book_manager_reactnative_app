import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Colors } from "../../constants/colors";
import { router } from "expo-router";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { useBook } from "../../hooks/useBook";
import { useUser } from "../../hooks/useUser";
import CustomHeader from "../../components/customHeader";

type BookStatus = "Reading" | "Completed" | "Want to Read";

export default function MyLibrary() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  const [activeTab, setActiveTab] = useState<BookStatus>("Reading");

  const { books, fetchBooks } = useBook();
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      fetchBooks();
    }
  }, [user]);

  const tabs: BookStatus[] = [
    "Reading",
    "Completed",
    "Want to Read",
  ];

  /*
    Convert books into the same structure.

    Reading:
    -> Shows Reading books.

    Want to Read:
    -> Shows books fetched from Appwrite.

    Completed:
    -> Shows completed books.
  */

  const FilteredBooks = [...books]
    .reverse()
    .filter((book) => book.status === activeTab);

  return (
    <>
      <StatusBar style="dark" />

      <ThemedView
        safeArea
        className="flex-1"
        style={{
          backgroundColor: theme.background,
        }}
      >
        {/* HEADER */}

        <ThemedView>
          <CustomHeader title="My Library" />
        </ThemedView>

        {/* TABS ANIMATION */}

        <Animated.View
          entering={FadeInDown.delay(200).duration(600)}
        >
          <ThemedView
            className="flex-row border-b px-4"
            style={{
              height: hp("7%"),
              borderBottomColor: theme.border,
              paddingHorizontal: wp("4%"),
            }}
          >
            {tabs.map((tab) => {
              const active = activeTab === tab;

              return (
                <TouchableOpacity
                  key={tab}
                  activeOpacity={0.7}
                  onPress={() => setActiveTab(tab)}
                  className="relative flex-1 items-center justify-center"
                >
                  <ThemedText
                    className="text-[14px]"
                    style={{
                      color: active
                        ? theme.activeTab
                        : theme.inactiveTab,

                      fontWeight: active ? "600" : "500",
                    }}
                  >
                    {tab}
                  </ThemedText>

                  {/* ACTIVE TAB LINE */}

                  {active && (
                    <ThemedView
                      className="absolute bottom-[-1px] rounded-full"
                      style={{
                        height: hp("0.4%"),
                        width: wp("18%"),
                        backgroundColor: theme.activeTab,
                      }}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </ThemedView>
        </Animated.View>

        {/* BOOK LIST */}

        <FlatList
          data={FilteredBooks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: wp("4%"),
            paddingTop: hp("2.5%"),
            paddingBottom: hp("4%"),
          }}
          renderItem={({ item, index }) => {
            const isCompleted = item.status === "Completed";

            return (
              <Animated.View
                entering={FadeInDown
                  .delay(350 + index * 150)
                  .duration(600)}
              >
                <ThemedView
                  className="mb-4 flex-row border"
                  style={{
                    minHeight: hp("19%"),
                    padding: wp("2.5%"),
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                    marginBottom: hp("2%"),
                  }}
                >
                  {/* BOOK IMAGE */}

                  <Image
                    source={
                      item.image
                        ? { uri: item.image }
                        : undefined
                    }
                    resizeMode="cover"
                    style={{
                      height: hp("19%"),
                      width: wp("25%"),
                      borderRadius: wp("2%"),
                    }}
                  />

                  {/* BOOK INFORMATION */}

                  <ThemedView
                    className="flex-1"
                    style={{
                      marginLeft: wp("5%"),
                      paddingTop: hp("0.4%"),
                    }}
                  >
                    {isCompleted ? (
                      <>
                        {/* COMPLETED STATUS */}

                        <ThemedView
                          className="flex-row items-center"
                          style={{
                            marginTop: hp("1.2%"),
                          }}
                        >
                          <Ionicons
                            name="checkmark-circle"
                            size={22}
                            color={theme.success}
                          />

                          <ThemedText
                            title
                            className="ml-2 text-[14px]"
                            style={{
                              color: theme.success,
                            }}
                          >
                            Completed
                          </ThemedText>
                        </ThemedView>

                        {/* TITLE */}

                        <ThemedText
                          title
                          numberOfLines={2}
                          className="text-[16px] font-bold"
                          style={{
                            marginTop: hp("1%"),
                            lineHeight: hp("2.5%"),
                          }}
                        >
                          {item.title}
                        </ThemedText>

                        {/* AUTHOR */}

                        <ThemedText
                          numberOfLines={1}
                          className="text-[13px]"
                          style={{
                            marginTop: hp("1%"),
                          }}
                        >
                          {item.author}
                        </ThemedText>

                        {/* READING SESSIONS */}

                        <ThemedText
                          className="text-[13px]"
                          style={{
                            marginTop: hp("2%"),
                          }}
                        >
                          Reading sessions:{" "}

                          <ThemedText title>
                            {item.sessions ?? 0}
                          </ThemedText>
                        </ThemedText>
                      </>
                    ) : (
                      <>
                        {/* BOOK TITLE */}

                        <ThemedText
                          title
                          numberOfLines={2}
                          className="text-[16px] font-bold"
                          style={{
                            lineHeight: hp("2.5%"),
                          }}
                        >
                          {item.title}
                        </ThemedText>

                        {/* AUTHOR */}

                        <ThemedText
                          numberOfLines={1}
                          className="text-[11px]"
                          style={{
                            marginTop: hp("1%"),
                          }}
                        >
                          {item.author}
                        </ThemedText>

                        {/* STATUS */}

                        <ThemedView
                          className="mb-5 mt-4 flex-row items-center"
                        >
                          <Ionicons
                            name="book-outline"
                            size={16}
                            color={theme.primary}
                          />

                          <ThemedText className="ml-2 text-[11px]">
                            Status:{" "}

                            <ThemedText title>
                              {activeTab === "Reading"
                                ? "Reading"
                                : "Want to Read"}
                            </ThemedText>
                          </ThemedText>
                        </ThemedView>

                        {/* OPEN DETAILS */}

                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() =>
                            router.push({
                              pathname: "../screens/bookDetails",
                              params: {
                                bookId: item.id,
                              },
                            })
                          }
                          style={{
                            height: hp("5%"),
                            width: wp("30%"),
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor:
                              item.status === "Reading"
                                ? "#FB923C"
                                : theme.primary,
                            shadowColor: "#fff",
                            elevation: 4,
                          }}
                        >
                          <ThemedText
                            title
                            className="text-center text-[13px]"
                            style={{
                              color: theme.surface,
                            }}
                          >
                            Open Details
                          </ThemedText>
                        </TouchableOpacity>
                      </>
                    )}
                  </ThemedView>
                </ThemedView>
              </Animated.View>
            );
          }}
          
          ListEmptyComponent={
            <Animated.View
              entering={FadeInDown.delay(350).duration(600)}
            >
              <View
                className="items-center"
                style={{
                  paddingTop: hp("12%"),
                }}
              >
                <Ionicons
                  name="library-outline"
                  size={55}
                  color={theme.inactiveTab}
                />

                <Text
                  className="mt-4 text-[17px]"
                  style={{
                    color: theme.textSecondary,
                  }}
                >
                  No books here yet
                </Text>
              </View>
            </Animated.View>
          }
        />
      </ThemedView>
    </>
  );
}
