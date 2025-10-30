import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { CartProvider } from '@/contexts/CartContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { OrdersProvider } from '@/contexts/OrdersContext';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { AddressProvider } from '@/contexts/AddressContext';
import { AppThemeProvider } from '@/contexts/ThemeContext';
import { I18nManager } from 'react-native';
import i18n from '../i18n';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AppThemeProvider>
      <LanguageProvider>
        <CurrencyProvider>
          <AuthProvider>
            <AddressProvider>
              <WishlistProvider>
                <OrdersProvider>
                  <CartProvider>
              <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
              <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="wishlist" options={{ headerShown: false }} />
                <Stack.Screen name="editProfile" options={{ headerShown: false }} />
                <Stack.Screen name="addresses" options={{ headerShown: false }} />
                <Stack.Screen name="auth/login" options={{ headerShown: false }} />
                <Stack.Screen name="auth/signup" options={{ headerShown: false }} />
                <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
              </Stack>
              <StatusBar style="auto" />
            </ThemeProvider>
          </CartProvider>
        </OrdersProvider>
        </WishlistProvider>
        </AddressProvider>
      </AuthProvider>
      </CurrencyProvider>
    </LanguageProvider>
    </AppThemeProvider>
  );
}
