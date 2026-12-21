import { Slot } from "expo-router";
import SafeScreen from "../../components/SafeScreen";
import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen"
import { useEffect } from "react";


SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({duration: 400, fade:true})
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error("Clerk Publishable Key is missing. Check your .env file.");
}
function AppContent() {
  const {isLoaded} = useAuth();
  useEffect(() =>{
    if(isLoaded) SplashScreen.hideAsync();
  }, [isLoaded]);
  return(
    <SafeScreen>
      <Slot />
    </SafeScreen>
  )
}
export default function RootLayout() {
  return (
    <ClerkProvider
      publishableKey={publishableKey}
      tokenCache={tokenCache}>
        <AppContent />
      <StatusBar style="dark" />
    </ClerkProvider>
  );
}