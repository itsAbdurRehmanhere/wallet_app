import { useSignIn } from "@clerk/expo/legacy";
import { Link, useRouter } from "expo-router";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Ionicons } from "@expo/vector-icons";
import { createStyles } from "../../../assets/styles/auth.styles";
import { useTheme, useThemedStyles } from "../../../context/ThemeContext";


export default function Page() {
  const { colors: COLORS } = useTheme();
  const styles = useThemedStyles(createStyles);
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!emailAddress.trim()) e.email = "Please enter your email";
    else if (!/^\S+@\S+\.\S+$/.test(emailAddress.trim()))
      e.email = "Please enter a valid email";
    if (!password) e.password = "Please enter your password";
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  };
  const onSignInPress = async () => {
    if (!isLoaded) return;
    setError("");
    if (!validate()) return;
    setSigningIn(true);

    // Start the sign-in process using the email and password provided
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress.trim(),
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        setSigningIn(false);
        console.error(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err) {
      setSigningIn(false);
      console.log("Sign In Error:", err);

      if (err.errors?.[0]?.code === "form_password_incorrect") {
        setError("Password is incorrect. Please try again.");
      } else if (err.errors?.[0]?.code === "form_identifier_not_found") {
        setError("No account found with this email address.");
      } else {
        setError(
          err.errors?.[0]?.longMessage ||
            "An error occurred. Please try again.",
        );
      }
    }
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      extraScrollHeight={30}
    >
      <View style={styles.container}>
        <Image
          source={require("../../../assets/images/img-1.png")}
          style={styles.illustration}
        />
        <Text style={styles.title}>Welcome Back</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={20} color={COLORS.expense} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={() => setError("")}>
              <Ionicons name="close" size={20} color={COLORS.textLight} />
            </TouchableOpacity>
          </View>
        ) : null}

        <TextInput
          style={[
            styles.input,
            (error || fieldErrors.email) && styles.errorInput,
          ]}
          autoCapitalize="none"
          keyboardType="email-address"
          value={emailAddress}
          placeholder="Enter email"
          placeholderTextColor="#9A8478"
          onFocus={() =>
            setFieldErrors((p) => [
              { ...p, email: null },
              { ...p, password: null },
            ])
          }
          onChangeText={(t) => {
            setEmailAddress(t);
            setFieldErrors((p) => ({ ...p, email: null }));
          }}
        />
        {fieldErrors.email && (
          <Text style={styles.fieldErrorText}>{fieldErrors.email}</Text>
        )}

        <TextInput
          style={[
            styles.input,
            (error || fieldErrors.password) && styles.errorInput,
          ]}
          value={password}
          placeholder="Enter password"
          placeholderTextColor="#9A8478"
          secureTextEntry={true}
          onFocus={() =>
            setFieldErrors((p) => [
              { ...p, email: null },
              { ...p, password: null },
            ])
          }
          onChangeText={(t) => {
            setPassword(t);
            setFieldErrors((p) => ({ ...p, password: null }));
          }}
        />
        {fieldErrors.password && (
          <Text style={styles.fieldErrorText}>{fieldErrors.password}</Text>
        )}

        <TouchableOpacity
          style={[styles.button, signingIn && { opacity: 0.7 }]}
          onPress={onSignInPress}
          disabled={signingIn}
        >
          {signingIn ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.buttonText}>Sign In</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>Don&apos;t have an account?</Text>

          <Link href="/sign-up" asChild>
            <TouchableOpacity>
              <Text style={styles.linkText}>Sign up</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}
