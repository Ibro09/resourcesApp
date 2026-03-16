import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface OnboardingScreenProps {
  title: string;
  description: string;
  image: any;
  onNext: () => void;
  onSkip: () => void;
  isLast?: boolean;
}

export default function OnboardingScreen({
  title,
  description,
  image,
  onNext,
  onSkip,
  isLast = false,
}: OnboardingScreenProps) {
  const colorScheme = useColorScheme() ?? "light";

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <Image source={image} style={styles.image} />
        <ThemedText type="title" style={styles.title}>
          {title}
        </ThemedText>
        <ThemedText style={styles.description}>{description}</ThemedText>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
          <ThemedText style={styles.skipText}>Skip</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onNext}
          style={[
            styles.nextButton,
          ,
          ]}
        >
          <ThemedText style={styles.nextText}>
            {isLast ? "Get Started" : "Next"}
          </ThemedText>
          {!isLast && (
            <IconSymbol
              name="chevron.right"
              size={16}
              color="#ffffff"
              style={styles.nextIcon}
            />
          )}
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    opacity: 0.8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 40,
  },
  skipButton: {
    padding: 10,
    borderColor: '#8800ff'
  },
  skipText: {
    fontSize: 16,
    opacity: 0.6,
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#8800ff',
  
  },
  nextText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  nextIcon: {
    marginLeft: 8,
  },
});
