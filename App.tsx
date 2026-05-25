import React, { useEffect } from 'react';
import { Platform, StatusBar, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Accelerometer } from 'expo-sensors';
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaView } from 'react-native-safe-area-context';

import { Routes, navigationRef } from '@routes';
import { SCREEN_ROUTES } from '@constants';
import { useUserStore } from '@store';
import Toast from 'react-native-toast-message';


function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    let lastShakeAt = 0;

    Accelerometer.setUpdateInterval(250);
    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      const magnitude = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();

      if (magnitude > 2.4 && now - lastShakeAt > 1200 && isAuthenticated && navigationRef.isReady()) {
        lastShakeAt = now;
        const currentRoute = navigationRef.getCurrentRoute();
        if (currentRoute?.name !== SCREEN_ROUTES.CREATE_TASK) {
          navigationRef.navigate(SCREEN_ROUTES.CREATE_TASK, { isEdit: false });
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, [isAuthenticated]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView
        style={{ flex: 1 }}
        edges={['left', 'right', 'bottom']}
      >
    <KeyboardProvider>
      {Platform.OS === 'android' ? (
        <StatusBar
          backgroundColor="transparent"
          translucent
          barStyle="dark-content"
        />
      ) : (
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      )}
      <Routes />
      <Toast />
      </KeyboardProvider>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

export default App;
