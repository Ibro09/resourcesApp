import { OnboardingProvider, useOnboarding } from "@/context/OnboardingContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import Onboarding from "./onboarding"; // your onboarding
import ResourcesLayout from "./resources/_layout"; // your layout

function RootContent() {
  const [loading, setLoading] = useState(true);
  const { showOnboarding, setShowOnboarding } = useOnboarding();

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const data = await AsyncStorage.getItem("onboarding");
        if (!data) {
          return setShowOnboarding(true);
        } else {
          setShowOnboarding(false);
        }
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };
    checkOnboarding();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (showOnboarding) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />;
  }

  // ✅ Render ResourcesLayout directly, no redirect
  return <ResourcesLayout />;
}

export default function Index() {
  return (
    <OnboardingProvider>
      <RootContent />
    </OnboardingProvider>
  );
}
