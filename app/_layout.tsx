import "../global.css";
import { BooksProvider } from "../contexts/BookContext";
import { UserProvider } from "../contexts/UserContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <UserProvider>
      <BooksProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        
        </Stack>
      </BooksProvider>
    </UserProvider>
  );
}
