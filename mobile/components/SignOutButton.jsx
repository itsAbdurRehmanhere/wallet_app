import { useClerk } from "@clerk/expo";
import { TouchableOpacity } from "react-native";
import { createStyles } from "../assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import ConfirmModal from "./ConfirmModal";
import { useState } from "react";
import { useTheme, useThemedStyles } from "../context/ThemeContext";

export const SignOutButton = () => {

  const { colors: COLORS } = useTheme();
  const styles = useThemedStyles(createStyles);
  // Use `useClerk()` to access the `signOut()` function
  const { signOut } = useClerk();
  const [showModal, setShowModal] = useState(false)

  return (
  <>
  <TouchableOpacity style={styles.logoutButton} onPress={() => setShowModal(true)}>
      <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
    </TouchableOpacity>
    <ConfirmModal 
      visible={showModal}
      title={"Logout"}
      message="Are you sure you want to logout?"
      confirmText="Logout"
      icon="log-out-outline"
      destructive
      onCancel={() => setShowModal(false)}
      onConfirm={() =>{
        setShowModal(false)
        signOut()
      }}
    />
  </>
    
  );
};