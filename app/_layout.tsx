import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import "react-native-reanimated";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { OnboardingProvider, useOnboarding } from "@/context/OnboardingContext";

import AsyncStorage from "@react-native-async-storage/async-storage";
import Onboarding from "./onboarding";

export const unstable_settings = {
  anchor: "resources",
};

function RootLayoutContent() {
  const [isReady, setIsReady] = useState(false);
  const [initialOnboardingLoaded, setInitialOnboardingLoaded] = useState(false);
  const { showOnboarding, setShowOnboarding } = useOnboarding();

  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(withTiming(-20, { duration: 500 }), -1, true);
  }, [translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  useEffect(() => {
    const loadOnboarding = async () => {
      try {
        const data = await AsyncStorage.getItem("onboarding");

        if (data) {
          const onboarding = JSON.parse(data);
          console.log(onboarding);

          setShowOnboarding(false);
          setInitialOnboardingLoaded(true);
        } else {
          setShowOnboarding(true);
          setInitialOnboardingLoaded(true);
        }
      } catch (e) {
        console.log(e);
      }
    };

    loadOnboarding();
  }, []);

  // Show splash for 2 seconds
  useEffect(() => {
    if (initialOnboardingLoaded) {
      const timer = setTimeout(() => {
        setIsReady(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [initialOnboardingLoaded]);

  if (!isReady) {
    return (
      <View style={[styles.container, { backgroundColor: "#ffffff" }]}>
        <Animated.View style={animatedStyle}>
          <Image
            source={require("@/assets/images/logo.png")}
            style={styles.logo}
          />
        </Animated.View>
      </View>
    );
  }

  if (showOnboarding) {
    return (
      <ThemeProvider value={DefaultTheme}>
        <Onboarding
          onComplete={async () => {
            setShowOnboarding(false);
          }}
        />
        <StatusBar style="auto" />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack initialRouteName="index">
        <Stack.Screen name="resources" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
        <Stack.Screen
          name="PdfViewer"
          options={{
            presentation: "modal",
            title: "PDF Viewer",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Profile"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <OnboardingProvider>
      <RootLayoutContent />
    </OnboardingProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
});
