import "../../global.css";

import { Stack } from "expo-router";

import { AuthProvider, useAuth } from "@/providers/auth";
import { NamazTimingsProvider } from "@/providers/namaz-timings";

export default function RootLayout() {
  return (
    <AuthProvider>
      <NamazTimingsProvider>
        <RootNavigator />
      </NamazTimingsProvider>
    </AuthProvider>
  );
}

function RootNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(protected)" />
      </Stack.Protected>
    </Stack>
  );
}
