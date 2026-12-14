import { Stack } from 'expo-router';
import { StatusBar } from "expo-status-bar";
import ThemedView from '../../components/ThemedView';
import GuestOnly from '../../components/auth/guestOnly';

export default function AuthLayout()  {

  return (
    <GuestOnly>
      <StatusBar style='dark' />
      <Stack screenOptions={{ headerShown: false, animation: 'none'}}
    />
    </GuestOnly>
  )
}
