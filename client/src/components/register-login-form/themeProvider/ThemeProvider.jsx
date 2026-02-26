import { createContext, useContext, useState, useEffect } from "react";
import themeSettings from "./themeSettings.js";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState(() => {
        const savedTheme = localStorage.getItem('userTheme');
        return savedTheme || 'light';
    });

    useEffect(() => {
        const theme = themeSettings[currentTheme];
        if (theme) {
            Object.entries(theme).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value);
            });
            localStorage.setItem('userTheme', currentTheme);
        }
    }, [currentTheme]);

    const changeTheme = (newTheme) => {
        if (currentTheme === newTheme) {
            return;
        }
        setCurrentTheme(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ currentTheme, changeTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);