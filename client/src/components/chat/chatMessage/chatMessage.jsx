import React from 'react';
import "../../chat/style.css";

function ChatMessage({ text, isUser  }) {
    return (
        <div className={`chat__message ${isUser  ? "user" : "other"}`}>
            <span className="chat__message-text">{text}</span>
        </div>
    );
}

export default ChatMessage;
