import React from "react";
import "./style.css";
import ChatMessage from "./chatMessage/chatMessage.jsx";
import ChatInput from "./chatInput/chatInput.jsx";
import Button from "../register-login-form/button";
import NotificationBadge from '../NotificationBadge/notificationBadge';


// Компонент Chat, который отвечает за отображение чата
export default class Chat extends React.Component {
    constructor(props) {
        super(props);
        // Инициализация состояния компонента
        this.state = {
            users: [
                // Массив пользователей с их сообщениями и другой информацией
                {
                    id: 1,
                    name: "Иван Иванов Иванович",
                    messages: [
                        { id: 1, text: "Привет, как дела?", read: false },
                        { id: 2, text: "У меня есть вопрос по проекту", read: false },
                        { id: 3, text: "Не забудь про встречу!", read: false },
                    ],
                    avatar: null,
                    group: "1101o",
                    role: 'student'
                },
                {
                    id: 2,
                    name: "Мария Петрова",
                    messages: [
                        { id: 1, text: "Как твои дела?", read: false },
                    ],
                    avatar: null,
                    group: "1102o",
                    role: 'student'
                },
                {
                    id: 3,
                    name: "Петр Сидорович",
                    messages: [
                        { id: 1, text: "Встреча в 15:00", read: false },
                        { id: 2, text: "Не забудь про встречу!", read: false },
                        { id: 3, text: "Не забудь про встречу!", read: false },
                        { id: 4, text: "Спасибо!", read: false },
                        { id: 5, text: "Спасибо!", read: false },
                        { id: 6, text: "Спасибо!", read: false },
                        { id: 7, text: "Спасибо!", read: false },
                        { id: 8, text: "Спасибо!", read: false },
                        { id: 9, text: "Спасибо!", read: false },
                        { id: 10, text: "Спасибо!", read: false },
                        { id: 11, text: "Спасибо!", read: false },
                    ],
                    avatar: null,
                    group: "1103o",
                    role: 'student'
                },
                {
                    id: 4,
                    name: "Алексей Иванов Петрович",
                    messages: [
                        { id: 1, text: "Привет!", read: false },
                    ],
                    avatar: null,
                    group: "1104o",
                    role: 'student'
                },
                {
                    id: 5,
                    name: "Светлана Васильевна",
                    messages: [
                        { id: 1, text: "Как дела?", read: false },
                    ],
                    avatar: null,
                    group: "1105o",
                    role: 'student'

                },
                {
                    id: 6,
                    name: "Дмитрий Сергеевич",
                    messages: [{ id: 1, text: "Привет!", read: false },],
                    avatar: null,
                    group: "1106o",
                    role: 'student'
                },
                {
                    id: 7,
                    name: "Елена Николаевна",
                    messages: [
                        { id: 1, text: "Как прошел твой день?", read: false },
                    ],
                    avatar: null,
                    group: "1107o",
                    role: 'member'
                },
                {
                    id: 8,
                    name: "Препод",
                    messages: [
                        { id: 1, text: "Сделать математику", read: false },
                    ],
                    avatar: null,
                    role: 'teacher',
                    group: "1108o",
                },
                {
                    id: 9,
                    name: "Сергей Викторович",
                    messages: [
                        { id: 1, text: "Привет, как дела?", read: false },
                        { id: 2, text: "У меня есть вопрос по проекту", read: false },
                        { id: 3, text: "Не забудь про встречу!", read: false },
                    ],
                    avatar: null,
                    group: "1109o",
                    role: 'student'
                },
                {
                    id: 10,
                    name: "Анна Сергеевна",
                    messages: [{ id: 1, text: "Привет!", read: false },],
                    avatar: null,
                    group: "1110o",
                    role: 'student'
                },
            ],
            currentUserId: 0, // ID текущего пользователя (отправителя)
            isOpen: false, // Статус открытия чата
            active: null, // ID активного пользователя (с которым ведется диалог)
            newMessage: "", // Новое сообщение, вводимое пользователем
        };

        // Подсчет непрочитанных сообщений для каждого пользователя
        this.state.users = this.state.users.map(user => ({
            ...user,
            unreadMessages: user.messages.filter(message => !message.read).length
        }));

        // Ссылка на элемент для прокрутки к последнему сообщению
        this.messagesEndRef = React.createRef();
    }

    // Метод для переключения состояния чата (открыт/закрыт)
    toggleChat = () => {
        this.setState((prevState) => ({
            isOpen: !prevState.isOpen,
            active: null,
        }));
    }

    // Метод для открытия диалога с выбранным пользователем
    openDialog = (userId) => {
        this.setState((prevState) => ({
            active: userId,
            users: prevState.users.map(user =>
                user.id === userId ? { ...user, unreadMessages: 0 } : user
            ),
        }), () => {
            const currentUser = this.state.users.find(user => user.id === this.state.active);
            if (!currentUser || currentUser.messages.length === 0) return;

            // Находим индекс первого непрочитанного сообщения
            const firstUnreadMessageIndex = currentUser.messages.findIndex(message => !message.read);
            const lastMessageIndex = currentUser.messages.length - 1;

            // Определяем, к какому сообщению прокручивать
            let targetMessageIndex = firstUnreadMessageIndex !== -1 ? firstUnreadMessageIndex : lastMessageIndex;

            // Прокручиваем к сообщению
            const targetMessageElement = document.querySelector(
                `.chat__message:nth-child(${targetMessageIndex + 1})`
            );

            if (targetMessageElement) {
                targetMessageElement.scrollIntoView({ behavior: "auto", block: "start" });
            }

            // Обновляем состояние сообщений, помечая их как прочитанные
            this.setState(prevState => ({
                users: prevState.users.map(user =>
                    user.id === userId
                        ? {
                            ...user,
                            messages: user.messages.map(message => ({ ...message, read: true })),
                            unreadMessages: 0
                        }
                        : user
                )
            }));
        });
    }

    // Метод для обработки изменений в поле ввода сообщения
    handleInputChange = (event) => {
        this.setState({ newMessage: event.target.value });
    }

    // Метод для отправки сообщения
    sendMessage = () => {
        const { newMessage, active, currentUserId } = this.state;
        if (newMessage.trim() !== "" && active) {
            this.setState((prevState) => {
                const updatedUsers = prevState.users.map(user =>
                    user.id === active ? {
                        ...user,
                        messages: [
                            ...user.messages,
                            { id: Date.now(), text: newMessage, read: true, senderId: currentUserId }
                        ],
                        unreadMessages: user.unreadMessages
                    } : user
                );
                return {
                    users: updatedUsers,
                    newMessage: "" // Очищаем поле ввода после отправки
                };
            }, this.scrollToBottom); // Прокручиваем к последнему сообщению
        }
    }

    // Метод для обработки нажатия клавиши
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            this.sendMessage(); // Отправляем сообщение при нажатии Enter
        }
    }

    // Метод для прокрутки к последнему сообщению
    scrollToBottom = () => {
        this.messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    // Метод, вызываемый при обновлении компонента
    componentDidUpdate(prevProps, prevState) {
        if (this.state.active && this.state.active !== prevState.active) {
            return;
        }

        if (this.state.active) {
            const currentUser = this.state.users.find(user => user.id === this.state.active);
            const prevUser = prevState.users.find(user => user.id === prevState.active);

            const newMessageReceived = currentUser && prevUser && currentUser.messages.length > prevUser.messages.length;

            if (newMessageReceived) {
                this.scrollToBottom(); // Прокручиваем вниз, если пришло новое сообщение
            }
        }
    }

    // Метод для получения последнего сообщения от пользователя
    getLastMessage = (userId) => {
        const user = this.state.users.find(user => user.id === userId);
        if (user && user.messages.length > 0) {
            const lastMessage = user.messages[user.messages.length - 1];
            return {
                text: lastMessage.text,
                sender: lastMessage.senderId === this.state.currentUserId ? "Я" : user.name
            };
        }
        return { text: "", sender: "" };
    }

    // Метод для обрезки строки до максимальной длины
    truncateString = (str, maxLength) => {
        return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
    }

    // Метод для рендеринга компонента
    render() {
        const { users, isOpen, active, newMessage } = this.state;
        const unreadUsersCount = users.filter(user => user.unreadMessages > 0).length; // Подсчет количества пользователей с непрочитанными сообщениями
        const defaultAvatar = "https://cdn1.flamp.ru/f095db715d8ab92aed99398c0d3d3892.png"; // URL по умолчанию для аватара
        const maxNameLength = 15; // Максимальная длина имени для отображения

        return (
            <div className={`chat ${isOpen ? 'open' : ''}`}>
                <div className="chat__header" onClick={this.toggleChat}>
                    <button className="chat__icon">
                        <svg class="main-icon" width="33" height="29" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="currentColor" />
                        </svg>
                        {unreadUsersCount > 0 && <NotificationBadge className="chat__count" count={unreadUsersCount} />} {/* Используем новый компонент */}
                    </button>
                </div>
                <div className="chat__content">
                    {!active ? (
                        <div className="chat__contacts">
                            {users.map(user => (
                                <div key={user.id} className="chat__contact" onClick={() => this.openDialog(user.id)}>
                                    <img src={user.avatar || defaultAvatar} alt={`${user.name}'s avatar`} className="chat__avatar" />
                                    <div className="chat__contact-info">
                                        <div className="chat__contact-name-group">
                                            <span className="chat__contact-name">
                                                {this.truncateString(user.name.split(" ")[0], maxNameLength)}
                                            </span>
                                            {user.group && user.name !== user.role && user.role !== "teacher" && user.role !== "admin" && (
                                                <span className="chat__contact-group">{user.group}</span>
                                            )}
                                        </div>
                                        <span className="chat__contact-last-message">{(() => {
                                            const lastMessage = this.getLastMessage(user.id);
                                            return lastMessage.text ? `${lastMessage.sender.split(" ")[0]}: ${lastMessage.text}` : "";
                                        })()}</span>
                                    </div>
                                    {user.unreadMessages > 0 && <NotificationBadge className="chat__contact-unread" count={user.unreadMessages > 9 ? '9+' : user.unreadMessages} />}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            <div className="chat__dialog-header">
                                <div className="chat__dialog-avatar">
                                    <img
                                        src={users.find(u => u.id === active).avatar || defaultAvatar}
                                        alt="User  Avatar"
                                        className="chat__avatar"
                                    />
                                </div>
                                <span className="chat__contact-name">
                                    {this.truncateString(users.find(u => u.id === active).name.split(" ")[0], maxNameLength)}
                                </span>
                                {users.find(u => u.id === active).group &&
                                    users.find(u => u.id === active).name !== "Математика" && (
                                        <span className="chat__contact-group">
                                            {users.find(u => u.id === active).group}
                                        </span>
                                    )}
                                <Button className="button-chat" onClick={() => this.setState({ active: null })}>Назад</Button> {/* Заменяем кнопку на компонент Button */}
                            </div>
                            <div className="chat__messages">
                                {users.find(u => u.id === active).messages.map((message) => (
                                    <ChatMessage key={message.id} text={message.text} isUser={message.senderId === this.state.currentUserId} />
                                ))}
                                <div ref={this.messagesEndRef} />
                            </div>
                            <ChatInput
                                newMessage={newMessage}
                                onInputChange={this.handleInputChange}
                                onSendMessage={this.sendMessage}
                                onKeyPress={this.handleKeyPress} // Передаем обработчик нажатия клавиш
                                classNameInput="chat__input"
                                buttonClassName="button-chat"
                            />
                        </>
                    )}
                </div>
            </div>
        );
    }
}