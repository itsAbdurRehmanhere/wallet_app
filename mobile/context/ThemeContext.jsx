import { createContext, useContext, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { THEMES } from "../constants/colors";


const STORAGE_KEY = "app_theme"
const DEFAULT_THEME = "coffee"

const getSavedTheme = () =>{
    try{
        const saved = SecureStore.getItem(STORAGE_KEY);
        return saved && THEMES[saved] ? saved : DEFAULT_THEME;
    }
    catch{
        return DEFAULT_THEME;
    }
};

const ThemeContext = createContext({
    themeName: DEFAULT_THEME,
    colors: THEMES[DEFAULT_THEME],
    setTheme:() =>{},
});

export function ThemeProvider({children}){
    const [themeName, setThemeName] = useState(getSavedTheme);

    const value = useMemo(
        () =>({
            themeName,
            colors: THEMES[themeName],
            setTheme: (name)=> {
            if(!THEMES[name]) return;
            setThemeName(name);
            SecureStore.setItemAsync(STORAGE_KEY, name).catch(() =>{});
            },
        }),
        [themeName]
    );
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
};


export const useTheme = () => useContext(ThemeContext)

export function useThemedStyles(createStyles){
    const { colors } = useTheme();
    return useMemo(() => createStyles(colors), [colors, createStyles]);
}