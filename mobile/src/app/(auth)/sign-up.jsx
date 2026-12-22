import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSignUp } from "@clerk/expo/legacy";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { createStyles } from "../../../assets/styles/auth.styles.js";
import { useTheme, useThemedStyles } from "../../../context/ThemeContext";


export default function SignUpScreen() {
  const { colors: COLORS } = useTheme();
  const styles = useThemedStyles(createStyles);
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  
  const onSignUpPress = async () => {
  if (!isLoaded) {
    console.log("Clerk is not loaded yet");
    return;
  }

  setError("");

  try {
    console.log("1. Starting signup...");

    await signUp.create({
      emailAddress,
      password,
    });

    console.log("2. Signup created successfully");

    await signUp.prepareEmailAddressVerification({
      strategy: "email_code",
    });

    console.log("3. Verification email requested");

    setPendingVerification(true);

    console.log("4. Switching to verification screen");

  } catch (err) {
    console.log("SIGNUP ERROR:", JSON.stringify(err, null, 2));

    setError(
      err.errors?.[0]?.longMessage ||
      err.message ||
      "An error occurred. Please try again."
    );
  }
};

  // Handle email verification
  const onVerifyPress = async () => {
    if (!isLoaded) return;

    setError("");

    try {
      const signUpAttempt =
        await signUp.attemptEmailAddressVerification({
          code,
        });

      if (signUpAttempt.status === "complete") {
        await setActive({
          session: signUpAttempt.createdSessionId,
        });

        // Navigate to authenticated application
        router.replace("/");
      } else {
        console.log("Signup verification status:", signUpAttempt);
        setError("Verification could not be completed. Please try again.");
      }
    } catch (err) {
      console.log("Verification Error:", err);

      setError(
        err.errors?.[0]?.longMessage ||
        "Invalid verification code. Please try again."
      );
    }
  };

  // Email verification screen
  if (pendingVerification) {
    return (
      <View style={styles.verificationContainer}>
        <Text style={styles.verificationTitle}>
          Verify your email
        </Text>

        {error ? (
          <View style={styles.errorBox}>
            <Ionicons
              name="alert-circle"
              size={20}
              color={COLORS.expense}
            />

            <Text style={styles.errorText}>{error}</Text>

            <TouchableOpacity onPress={() => setError("")}>
              <Ionicons
                name="close"
                size={20}
                color={COLORS.textLight}
              />
            </TouchableOpacity>
          </View>
        ) : null}

        <TextInput
          style={[styles.verificationInput, error && styles.errorInput]}
          value={code}
          placeholder="Enter your verification code"
          placeholderTextColor="#9A8478"
          keyboardType="number-pad"
          onChangeText={setCode}
        />

        <TouchableOpacity
          onPress={onVerifyPress}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Verify</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Signup screen
  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
    >
      <View style={styles.container}>
        <Image
          source={require("../../../assets/images/revenue-i2.png")}
          style={styles.illustration}
        />

        <Text style={styles.title}>Create Account</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Ionicons
              name="alert-circle"
              size={20}
              color={COLORS.expense}
            />

            <Text style={styles.errorText}>{error}</Text>

            <TouchableOpacity onPress={() => setError("")}>
              <Ionicons
                name="close"
                size={20}
                color={COLORS.textLight}
              />
            </TouchableOpacity>
          </View>
        ) : null}

        <TextInput
          style={[styles.input, error && styles.errorInput]}
          autoCapitalize="none"
          keyboardType="email-address"
          value={emailAddress}
          placeholder="Enter email"
          placeholderTextColor="#9A8478"
          onChangeText={setEmailAddress}
        />

        <TextInput
          style={[styles.input, error && styles.errorInput]}
          value={password}
          placeholder="Enter password"
          placeholderTextColor="#9A8478"
          secureTextEntry={true}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={onSignUpPress}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Already have an account?
          </Text>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}