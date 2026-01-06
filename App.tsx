import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/contexts/AuthContext';
import { CartProvider } from './src/contexts/CartContext';
import AppNavigator from './src/navigation/AppNavigator';
import Toast from 'react-native-toast-message';
import { toastConfig } from './src/components/common/ToastConfig';
import './src/i18n/config';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <View style={styles.container}>
          <AppNavigator />
          <StatusBar style="light" />
          <Toast config={toastConfig} />
        </View>
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
