import React from 'react';
import Button from "../../register-login-form/button";
import Input from "../../register-login-form/input";

function ChatInput({ newMessage, onInputChange, onSendMessage, classNameInput, buttonClassName , onKeyPress}) {
    return (
        <div className="chat__input">
            <Input
                type="text"
                value={newMessage}
                onChange={onInputChange}
                placeholder="Введите сообщение.."
                className={classNameInput}
                onKeyPress={onKeyPress}
            />
            <Button  onClick={onSendMessage} className={buttonClassName}>Отправить</Button>
        </div>
    );
}

export default ChatInput;