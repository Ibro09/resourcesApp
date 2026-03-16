import { SlideAnswers, useOnboarding } from "@/context/OnboardingContext";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import OnboardingScreen from "./OnboardingScreen";
import SlidingQuestions from "./SlideInScreen";

const screens = [
  {
    title: "Welcome to Course Resources",
    description:
      "Access study materials, notes, and resources for your university courses. Get started with personalized content for your level and semester.",
    image: require("@/assets/images/logo.png"),
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Tell us your department, level, and semester to unlock relevant course materials. From 100 Level to advanced courses, we've got you covered.",
    image: require("@/assets/images/logo.png"),
  },
  {
    title: "Study Anytime, Anywhere",
    description:
      "Download resources, take notes, and sync across devices. Never miss important course information with our organized resource hub.",
    image: require("@/assets/images/logo.png"),
  },
];

interface OnboardingProps {
  onComplete: (answers?: SlideAnswers) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [showSlidingQuestions, setShowSlidingQuestions] = useState(false);
  const { setSlideAnswers } = useOnboarding();

  const handleNext = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    } else {
      // Last onboarding screen - start SlidingQuestions
      setShowSlidingQuestions(true);
    }
  };

  const handleSkip = () => {
    // user skipped everything; no answers to record
    onComplete();
  };

  const handleSlidingQuestionsComplete = (answers: Record<number, string>) => {
    // store answers in context as well as notify parent
    console.log("SlidingQuestions answers:", answers);
    setSlideAnswers(answers);
    onComplete(answers);
  };

  const currentScreenData = screens[currentScreen];

  if (showSlidingQuestions) {
    return (
      <View style={styles.container}>
        <SlidingQuestions onComplete={handleSlidingQuestionsComplete} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <OnboardingScreen
        title={currentScreenData.title}
        description={currentScreenData.description}
        image={currentScreenData.image}
        onNext={handleNext}
        onSkip={handleSkip}
        isLast={currentScreen === screens.length - 1}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
