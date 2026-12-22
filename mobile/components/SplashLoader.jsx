import { useEffect, useRef } from "react";
import { View, Text, Image, ActivityIndicator, Animated, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";
import { useTheme, useThemedStyles } from "../context/ThemeContext";

export default function SplashLoader({ message = "Loading...", overlay = false }) {
  const { colors: COLORS } = useTheme();
  const styles = useThemedStyles(createStyles);
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, overlay && StyleSheet.absoluteFill]}>
      <Animated.View style={{ alignItems: "center", opacity: fade, transform: [{ scale }] }}>
        <Image source={require("../assets/images/img-1.png")} style={styles.logo} resizeMode="contain" />
        <Text style={styles.appName}>Expense Tracker</Text>
        <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 24 }} />
        <Text style={styles.message}>{message}</Text>
      </Animated.View>
    </View>
  );
}

const createStyles= (COLORS) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    zIndex: 100,
    elevation: 100,
  },
  logo: { width: 120, height: 120 },
  appName: { fontSize: 24, fontWeight: "700", color: COLORS.text, marginTop: 16 },
  message: { fontSize: 14, color: COLORS.textLight, marginTop: 12 },
});