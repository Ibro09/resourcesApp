import { useOnboarding } from "@/context/OnboardingContext";
import { Image } from "expo-image";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";

import Bio111Screen from "../resources/Bio111";
import Chm111Screen from "../resources/Chm111";
import Cpt111Screen from "../resources/Cpt111";
import Cpt121Screen from "../resources/Cpt121";
import Css121Screen from "../resources/Css121";
import Gst103Screen from "../resources/Gst103";
import Gst110Screen from "../resources/Gst110";
// import HomeScreen from "../resources/index";
import Mat111Screen from "../resources/Mat111";
import Mat112Screen from "../resources/Mat112";
import Mat121Screen from "../resources/Mat121";
import Phy100Screen from "../resources/Phy100";
import Phy113Screen from "../resources/Phy113";
import Phy123Screen from "../resources/Phy123";
import Sta121Screen from "../resources/Sta121";
import Sta127Screen from "../resources/Sta127";

const Tab = createMaterialTopTabNavigator();

export default function TabLayout() {
  const { slideAnswers } = useOnboarding();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const secondAnswer = slideAnswers[1];
  console.log(secondAnswer, "llllllllll");

  const tabs = [];

  // Default to showing Home and Explore if no clear answer
  if (!secondAnswer) {
    tabs.push({ name: "Home", component: Chm111Screen, icon: "house.fill" });
  } else if (
    (secondAnswer === "Option 1" ||
      secondAnswer === "Freshman" ||
      secondAnswer === "100 Level") &&
    slideAnswers[2] === "First Semester"
  ) {
        tabs.push({
      name: "CHM 111",
      component: Chm111Screen,
      icon: "flame.fill",
    });
    tabs.push({
      name: "CPT 111",
      component: Cpt111Screen,
      icon: "computerchip.fill",
    });

    tabs.push({
      name: "GST 103",
      component: Gst103Screen,
      icon: "globe.americas.fill",
    });
    tabs.push({
      name: "PHY 100",
      component: Phy100Screen,
      icon: "atom",
    });
    tabs.push({
      name: "PHY 113",
      component: Phy113Screen,
      icon: "atom",
    });
    tabs.push({
      name: "BIO 111",
      component: Bio111Screen,
      icon: "leaf.fill",
    });
    tabs.push({
      name: "MAT 111",
      component: Mat111Screen,
      icon: "function",
    });
    tabs.push({
      name: "MAT 112",
      component: Mat112Screen,
      icon: "function",
    });
  } else if (
    (secondAnswer === "Option 1" ||
      secondAnswer === "Freshman" ||
      secondAnswer === "100 Level") &&
    slideAnswers[2] === "Second Semester"
  ) {
    tabs.push({
      name: "PHY 123",
      component: Phy123Screen,
      icon: "atom",
    });
    tabs.push({
      name: "GST 110",
      component: Gst110Screen,
      icon: "globe.americas.fill",
    });

    tabs.push({
      name: "STA 127",
      component: Sta127Screen,
      icon: "chart.bar.fill",
    });
    tabs.push({
      name: "STA 121",
      component: Sta121Screen,
      icon: "chart.bar.fill",
    });
    tabs.push({
      name: "CSS 121",
      component: Css121Screen,
      icon: "paintbrush.fill",
    });
    tabs.push({
      name: "cpt 121",
      component: Cpt121Screen,
      icon: "computerchip.fill",
    });
    tabs.push({
      name: "PHY 100",
      component: Phy100Screen,
      icon: "atom",
    });
    tabs.push({
      name: "MAT 121",
      component: Mat121Screen,
      icon: "function",
    });
  } else {
    // Fallback: always show Home if nothing else matches
    tabs.push({ name: "Home", component: Chm111Screen, icon: "house.fill" });
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={styles.logo}
        />
        <TouchableOpacity onPress={() => setSidebarOpen(true)}>
          <IconSymbol
            size={28}
            name="line.horizontal.3"
            color={Colors.light.tint}
          />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <Tab.Navigator
        screenOptions={{
          tabBarScrollEnabled: true,
          tabBarIndicatorStyle: {
            backgroundColor: Colors.light.tint,
          },

          tabBarActiveTintColor: Colors.light.tint,
          tabBarInactiveTintColor: "#888",
        }}
      >
        {tabs.map((tab) => (
          <Tab.Screen
            key={tab.name}
            name={tab.name}
            component={tab.component}
            options={{
              tabBarIcon: ({ color }) => (
                <IconSymbol size={18} name={tab.icon} color={color} />
              ),
              tabBarLabel: ({ color }) => (
                <Text style={{ color }}>{tab.name}</Text>
              ),
            }}
          />
        ))}
      </Tab.Navigator>

      {/* Sidebar */}
      {sidebarOpen && <Sidebar setSidebarOpen={setSidebarOpen} />}
    </View>
  );
}

// ----------------------------
// Sidebar Component
// ----------------------------
import { useRouter } from "expo-router";

function Sidebar({ setSidebarOpen }: any) {
  const router = useRouter();

  const navigateToProfile = () => {
    setSidebarOpen(false);
    router.push("/Profile");
  };
  const navigateToPdfViewer = () => {
    setSidebarOpen(false);
    router.push("/(tabs)");
  };

  return (
    <>
      <TouchableOpacity
        style={styles.overlay}
        onPress={() => setSidebarOpen(false)}
        activeOpacity={1}
      />
      <View style={styles.sidebar}>
        <View style={styles.sidebarHeader}>
          <Image
            source={require("@/assets/images/logo.png")}
            style={styles.sidebarLogo}
          />
          <TouchableOpacity onPress={() => setSidebarOpen(false)}>
            <IconSymbol size={28} name="xmark" color={"#8800ff"} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.menuItem} onPress={navigateToProfile}>
          <IconSymbol
            name="person.circle"
            size={20}
            color={"#8800ff"}
            style={styles.menuIcon}
          />
          <Text style={styles.sidebarText}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={navigateToPdfViewer}>
          <IconSymbol
            name="books.vertical"
            size={20}
            color={"#8800ff"}
            style={styles.menuIcon}
          />
          <Text style={styles.sidebarText}>Resources</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol
            name="gearshape"
            size={20}
            color={"#8800ff"}
            style={styles.menuIcon}
          />
          <Text style={styles.sidebarText}>Clear Details</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

// ----------------------------
// Styles
// ----------------------------
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: "#ffffff",
  },
  logo: { width: 50, height: 50 },
  hamburger: { padding: 10 },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 9,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 300,
    height: "100%",
    backgroundColor: "#ffffff",
    paddingTop: 20,
    zIndex: 10,
  },
  sidebarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 130,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sidebarLogo: { width: 70, height: 70 },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderBottomColor: "#8800ff",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  sidebarText: { fontSize: 18, marginVertical: 10, color: "#000" },
  menuIcon: { marginRight: 15 },
});
