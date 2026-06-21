import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppProvider } from '@/context/app-context';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" options={{ gestureEnabled: false }} />
        <Stack.Screen name="tool/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="tool/screener" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      </Stack>
      <StatusBar style="dark" />
    </AppProvider>
  );
}
