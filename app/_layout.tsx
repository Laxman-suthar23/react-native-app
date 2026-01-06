import { CartProvider } from '@/src/context/CartProvider';
import { Stack } from 'expo-router';
import { LogBox } from 'react-native';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  LogBox.ignoreAllLogs()
  return (
    <SafeAreaProvider>
      <CartProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}>
          <Stack.Screen name="index" options={{ title: 'Events' }} />
          <Stack.Screen name="event/[id]" options={{ title: 'Event Details' }} />
          <Stack.Screen name="cart" options={{ title: 'Cart' }} />
        </Stack>
      </CartProvider>
    </SafeAreaProvider>
  );
}
