import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import Toast from 'react-native-toast-message';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  // Load custom font
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Wait for fonts to load
  if (!loaded) return null;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Login screen */}
        <Stack.Screen name="index" />

        {/* Tabs after login */}
        <Stack.Screen name="(tabs)" />

        {/* Error / Not Found */}
        <Stack.Screen name="+not-found" />
      </Stack>

      {/* Global toast container */}
      <Toast />

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
