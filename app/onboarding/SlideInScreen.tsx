import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

// Question options with conditional logic for question 3
const getQuestionsWithOptions = (answers: Record<number, string>) => {
  const baseQuestions = [
    {
      id: 1,
      text: "Which department are you in?",
      options: [
        "Computer Science",
       
      ],
    },
    {
      id: 2,
      text: "What level/year are you?",
      options: ["100 Level" ],
    },
    {
      id: 3,
      text: "What Semester are you in?",
      options: ["First Semester", "Second Semester"],
    },
  ];

  // Question 3 options depend on question 2 answer
  const question2Answer = answers[1];


  return [
    ...baseQuestions,
  ];
};

interface SlidingQuestionsProps {
  onComplete: (answers: Record<number, string>) => void;
}

export default function SlidingQuestions({
  onComplete,
}: SlidingQuestionsProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const slideAnim = useRef(new Animated.Value(height)).current;
  const questions = getQuestionsWithOptions(answers);

  // Animate question in
  useEffect(() => {
    slideAnim.setValue(height); // start from bottom
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentQuestion]);

const saveOnboarding = async (data: Record<number, string>) => {
  try {
    await AsyncStorage.setItem("onboarding", JSON.stringify(data));
  } catch (e) {
    console.log(e);
  }
};


  const handleAnswer = (answer: string) => {
    // Log the answer
    console.log(`Question ${currentQuestion + 1}: ${answer}`);

    // Save answer
    setAnswers((prev) => ({ ...prev, [currentQuestion]: answer }));

    if (currentQuestion < questions.length - 1) {
      // Animate slide up for current question before next
      Animated.timing(slideAnim, {
        toValue: -height,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setCurrentQuestion(currentQuestion + 1);
      });
    } else {
      // Last question → finish
      const finalAnswers = { ...answers, [currentQuestion]: answer };
      console.log("All answers:", finalAnswers);
      saveOnboarding(finalAnswers);
      onComplete(finalAnswers);
    }
  };

  const question = questions[currentQuestion];

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.questionContainer,
          { transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.questionText}>{question.text}</Text>

        {/* Render specific options for each question */}
        {question.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionButton}
            onPress={() => handleAnswer(option)}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* Progress indicator */}
      <Text style={styles.progressText}>
        Question {currentQuestion + 1} of {questions.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#ffffff",
  },
  questionContainer: {
    width: "100%",
    alignItems: "center",
  },
  questionText: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 30,
    textAlign: "center",
  },
  optionButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginBottom: 15,
    width: "80%",
    alignItems: "center",
  },
  optionText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
  },
  progressText: {
    marginTop: 30,
    fontSize: 14,
    color: "#888",
  },
});
