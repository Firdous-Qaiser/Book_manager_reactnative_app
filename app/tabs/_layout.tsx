import React from "react";
import { Tabs, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, TouchableOpacity, useColorScheme } from "react-native";
import { Colors } from "../../constants/colors";
import UserOnly from "../../components/auth/userOnly";


{/*
  elevation:- add shadow to tabBar, makes tabBar look raised above the screen
  {color, size}:- Tab component automatically give size to the bottom
  navigation bar, and {color} use the current icon color 'ActiveIconColor' OR
  'InactiveIconColor for tab icon and Label.
*/}

export default function TabsLayout() {
  const colorScheme = useColorScheme() ?? "light";
  const theme = Colors[colorScheme];

  return (
    <UserOnly>
      <View className="flex-1">

        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarShowLabel: true,

            tabBarActiveTintColor: theme.activeTab,
            tabBarInactiveTintColor: theme.inactiveTab,

            tabBarStyle: {
              height: 100,
              paddingTop: 8,
              paddingBottom: 8,
              backgroundColor: theme.surface,
              borderTopWidth: 0,
              elevation: 8,
            },

            // Equal space for the 3 tabs
            tabBarItemStyle: {
              flex: 1,
            },

            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: "600",
            },
          }}
        >

          {/* HOME */}
          <Tabs.Screen
            name="home"
            options={{
              title: "Home",

              tabBarIcon: ({ color }) => (
                <Ionicons
                  name="home-outline"
                  size={26}
                  color={color}
                />
              ),
            }}
          />

          {/* MY LIBRARY */}
          <Tabs.Screen
            name="myLibrary"
            options={{
              title: "My Library",

              tabBarIcon: ({ color }) => (
                <Ionicons
                  name="book-outline"
                  size={26}
                  color={color}
                />
              ),
            }}
          />

          {/* PROFILE */}
          <Tabs.Screen
            name="profile"
            options={{
              title: "Profile",

              tabBarIcon: ({ color }) => (
                <Ionicons
                  name="person-outline"
                  size={26}
                  color={color}
                />
              ),
            }}
          />

          {/* SEARCH BOOKS
              Hidden from the bottom tab bar.
              We open it using the + button. */}
          <Tabs.Screen
            name="searchBooks"
            options={{
              href: null,
            }}
          />

        </Tabs>

        {/* CENTER + BUTTON */}

        {/*
          Left-1/2 = Move the Left edge if circle 50% from its parent element
          
          translate-x-1/2 = Move back the circle [Left edge] 50% from its 
          own width
          
          1/2 = means half of element width.

          bottom: 60 = Move the circle 60px from its parent's bottom
        */}
        
        <View
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: 100,
          }}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.replace("/tabs/searchBooks")}
          >
            <View
              className="h-[58px] w-[58px] items-center justify-center rounded-full"
              style={{
                backgroundColor: theme.primary,
              }}
            >
              <Ionicons
                name="add"
                size={32}
                color={theme.surface}
              />
            </View>
          </TouchableOpacity>
        </View>

      </View>
    </UserOnly>
  );
}
