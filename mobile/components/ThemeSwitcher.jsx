import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEMES } from "../constants/colors";
import { useTheme, useThemedStyles } from "../context/ThemeContext";



const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ThemeSwitcher(){
    const { themeName, colors, setTheme } = useTheme();
    const styles = useThemedStyles(createStyles)
    const [open, setOpen] = useState(false);

    const choose = (name) =>{
        setTheme(name)
        setOpen(false)
    }

    return(
        <>
        <TouchableOpacity style={styles.iconButton} onPress={()=> setOpen(true)}>
            <Ionicons name = "color-palette-outline" size={22} color={colors.text}/>
        </TouchableOpacity>

        <Modal visible={open} transparent animationType = "fade" onRequestClose ={() => setOpen(false)}>
            <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
                <Pressable style={styles.box} onPress={() => {}}>
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>Choose a Theme</Text>
                        <TouchableOpacity onPress={() => setOpen(false)}>
                            <Ionicons name="close" size={24} color={colors.textLight}/>
                        </TouchableOpacity>
                    </View>
                    {Object.entries(THEMES).map(([name, t]) =>{
                        const selected = name === themeName;
                        return(
                            <TouchableOpacity
                  key={name}
                  style={[
                    styles.option,
                    { backgroundColor: t.background, borderColor: selected ? t.primary : t.border },
                    selected && styles.optionSelected,
                  ]}
                  onPress={() => choose(name)}
                >
                  <View style={styles.swatches}>
                    {[t.primary, t.income, t.expense].map((c, i) => (
                      <View key={i} style={[styles.swatch, { backgroundColor: c }]} />
                    ))}
                  </View>
                  <Text style={[styles.optionText, { color: t.text }]}>{capitalize(name)}</Text>
                  {selected && <Ionicons name="checkmark-circle" size={22} color={t.primary} />}
                </TouchableOpacity>
                        )
                    })}
                </Pressable>

            </Pressable>
        </Modal>

        
        </>
    )
}

const createStyles = (COLORS) =>
  StyleSheet.create({
    iconButton: {
      padding: 10,
      borderRadius: 20,
      backgroundColor: COLORS.card,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 24 },
    box: { backgroundColor: COLORS.card, borderRadius: 16, padding: 20 },
    headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
    title: { fontSize: 18, fontWeight: "700", color: COLORS.text },
    option: {
      flexDirection: "row",
      alignItems: "center",
      padding: 14,
      borderRadius: 12,
      borderWidth: 1,
      marginBottom: 10,
    },
    optionSelected: { borderWidth: 2 },
    swatches: { flexDirection: "row", marginRight: 12 },
    swatch: { width: 20, height: 20, borderRadius: 10, marginRight: -6, borderWidth: 2, borderColor: "#fff" },
    optionText: { flex: 1, fontSize: 16, fontWeight: "600", marginLeft: 6 },
  });