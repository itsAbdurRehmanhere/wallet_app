import { Slot } from "expo-router";
import SafeScreen from "../../components/SafeScreen";
import SplashLoader from "../../components/SplashLoader";
import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { ThemeProvider } from "../../context/ThemeContext";

// keep the native splash until our animated one is ready to take over
SplashScreen.preventAutoHideAsync();

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error("Clerk Publishable Key is missing. Check your .env file.");
}

const MIN_SPLASH_TIME = 1500; // ms — so the animation doesn't just flash by

function AppContent() {
  const { isLoaded } = useAuth();
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    // native splash → animated splash
    SplashScreen.hideAsync();
    const timer = setTimeout(() => setMinTimePassed(true), MIN_SPLASH_TIME);
    return () => clearTimeout(timer);
  }, []);

  // show the splash until Clerk is ready AND the minimum time has passed
  if (!isLoaded || !minTimePassed) {
    return <SplashLoader message="Getting things ready..." />;
  }

  return (
    <SafeScreen>
      <Slot />
    </SafeScreen>
  );
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ThemeProvider>
        <AppContent />
      <StatusBar style="dark" />
      </ThemeProvider>
    </ClerkProvider>
  );
}