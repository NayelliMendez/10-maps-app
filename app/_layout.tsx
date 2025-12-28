import PermissionsCheckerProvider from '@/presentation/providers/PermissionsCheckerProvider';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import 'react-native-reanimated';


export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <PermissionsCheckerProvider>
        <Stack>
          <Stack.Screen name="loading/index" options={{ animation: 'none' }} />
          <Stack.Screen name="map/index" options={{ animation: 'fade' }} />
          <Stack.Screen name="permissions/index" options={{ animation: 'fade' }} />
        </Stack>

      </PermissionsCheckerProvider>
    </ThemeProvider>
  );
}
