import { View, ActivityIndicator } from "react-native";
import { createStyles } from "../assets/styles/home.styles";
import { useTheme, useThemedStyles } from "../context/ThemeContext";

const PageLoader = () => {
  const { colors: COLORS } = useTheme();
    const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
};
export default PageLoader;