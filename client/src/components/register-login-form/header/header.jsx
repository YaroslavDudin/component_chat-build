import './style.css';
import renderLoginForm from '../loginForm/loginForm.jsx';
import renderRegisterForm from '../loginForm/loginForm.jsx';
import LoginForm from "../loginForm/loginForm.jsx";
import ToggleTheme from "../ToggleTheme/index.js";

function Header() {
    return (
        <header>
            <nav className="navbar">
                <a href="#" className="logo">Hexlet LMS</a>
                <div className="nav-links">
                    <a href="#">О нас</a>
                    <a href="#">Поддержка </a>
                </div>
                <div className="auth-links">
                    <ToggleTheme></ToggleTheme>
                    {/*<a href="#" onClick={() => renderLoginForm && <LoginForm/>}>Вход</a>*/}
                    {/*<a href="#" onClick={() => renderRegisterForm && <LoginForm/>}>Регистрация</a>*/}
                </div>
            </nav>
        </header>
    );
}

export default Header;