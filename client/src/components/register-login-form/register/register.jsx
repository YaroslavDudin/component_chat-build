import './style.css';
import { ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from "../header/index.js";
// import Main from "../main/index.js";
import {useState} from "react";
import LoginForm from "../loginForm/";

function RegisterForm() {
    const [activeForm, setActiveForm] = useState('register');

    const toggleForm = (form) => setActiveForm(form);
    return (
        <>
            <Header activeForm={activeForm} toggleForm={toggleForm} />
            {/*<Main activeForm={activeForm} toggleForm={toggleForm} />*/}
            <LoginForm initialRole="User" />
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
        </>
    );
}

export default RegisterForm;