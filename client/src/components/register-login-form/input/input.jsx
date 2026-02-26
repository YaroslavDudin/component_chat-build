import React, { useState } from 'react';
import { BiHide, BiShow } from "react-icons/bi";
import './Input.css'; // Подключаем CSS-файл для стилей

function Input({ label, type = 'text', value, onChange, error, placeholder , className , onKeyPress}) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    return (
        <div className="input-container">
            <label>{label}</label>
            <div className="input-wrapper">
                <input
                    type={isPasswordVisible ? 'text' : type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={className}
                    onKeyPress={onKeyPress}
                />
                {type === 'password' && (
                    <span className="toggle-icon" onClick={togglePasswordVisibility}>
                        {isPasswordVisible ? <BiHide /> : <BiShow />}
                    </span>
                )}
            </div>
            {error && <span className="error-message">{error}</span>}
        </div>
    );
}

export default Input;