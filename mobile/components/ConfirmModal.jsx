import { ActivityIndicator, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme, useThemedStyles } from "../context/ThemeContext";


export default function ConfirmModal({
visible,
title,
message,
confirmText = "Confirm",
cancelText = "Cancel",
destructive = false,
loading = false,
icon = "alert-circle-outline",
onConfirm,
onCancel,
}){
    const { colors: COLORS } = useTheme();
    const styles = useThemedStyles(createStyles);
    const accent = destructive ? COLORS.expense : COLORS.primary
    return(
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
            <View style={styles.backdrop}>
                <View style = {styles.box}>
                    <Ionicons name={icon} size={44} color={accent} style={{alignSelf: "center"}} />
                    <Text style={styles.title}>{title}</Text>
                    {!!message && <Text style={styles.message}>{message}</Text>}

                    <View style={styles.row}>
                        <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={onCancel} disabled={loading}>
                            <Text style={styles.cancelText}>{cancelText}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                        style={[styles.btn, {backgroundColor:accent}]}
                        onPress={onConfirm}
                        disabled={loading}
                        >
                            {
                                loading ? (
                                    <ActivityIndicator color={COLORS.white} />):(
                                        <Text style={styles.confirmText}>{confirmText}</Text>
                                    )
                            }
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

const createStyles = (COLORS) => StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 24 },
  box: { backgroundColor: COLORS.card, borderRadius: 16, padding: 20 },
  title: { fontSize: 18, fontWeight: "700", color: COLORS.text, textAlign: "center", marginTop: 10 },
  message: { fontSize: 15, color: COLORS.textLight, textAlign: "center", marginTop: 6 },
  row: { flexDirection: "row", gap: 12, marginTop: 20 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: "center" },
  cancelBtn: { borderWidth: 1, borderColor: COLORS.border },
  cancelText: { color: COLORS.text, fontWeight: "600" },
  confirmText: { color: COLORS.white, fontWeight: "600" },
});