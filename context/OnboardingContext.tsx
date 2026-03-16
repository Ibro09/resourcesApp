import React, { createContext, useContext, useState } from "react";

export type SlideAnswers = Record<number, string>;

interface OnboardingContextType {
  slideAnswers: SlideAnswers;
  setSlideAnswers: React.Dispatch<React.SetStateAction<SlideAnswers>>;
  showOnboarding: boolean;
  setShowOnboarding: React.Dispatch<React.SetStateAction<boolean>>;
  resetOnboarding: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined,
);

export const OnboardingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [slideAnswers, setSlideAnswers] = useState<SlideAnswers>({});
  const [showOnboarding, setShowOnboarding] = useState(true);

  const resetOnboarding = () => {
    setSlideAnswers({});
    setShowOnboarding(true);
  };

  return (
    <OnboardingContext.Provider
      value={{
        slideAnswers,
        setSlideAnswers,
        showOnboarding,
        setShowOnboarding,
        resetOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return ctx;
}
