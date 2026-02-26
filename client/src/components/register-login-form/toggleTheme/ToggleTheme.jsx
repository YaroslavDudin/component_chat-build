import "./style.css"; // Подключите стили
import { useTheme } from "../themeProvider/ThemeProvider";

const ToggleTheme = () => {
    const { currentTheme, changeTheme } = useTheme();

    const toggleTheme = () => {
        if (currentTheme === 'dark') {
            changeTheme('light');
        } else {
            changeTheme('dark');
        }
    };

    return (
        <div className="radio-btn" onClick={toggleTheme}>
            <div className={`radio-inner ${currentTheme === 'dark' ? "active" : ""}`}></div>
        </div>
    );
};

export default ToggleTheme;