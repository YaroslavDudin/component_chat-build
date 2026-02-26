

import React, { useState } from "react";
import dashBoardIcon from '../../../assets/dashBord ico.svg';
import scheduleIcon from '../../../assets/schedule.svg';
import organizationIcon from '../../../assets/organization.svg';
import libraryIcon from '../../../assets/library.svg';
import chatIcon from '../../../assets/chatIcon.svg';
import activityIcon from '../../../assets/activityIcon.svg';
import settingsIcon from '../../../assets/settingsIcon.svg';
import supportIcon from '../../../assets/supportIcon.svg';
import avatarIcon from '../../../assets/avatarIcon.jpg';
import "./style.css";
import ToggleTheme from "../../register-login-form/toggleTheme/index.js";
import avatar from '../../../assets/avatar.jpg';
// Компоненты форм
const DashboardForm = () => (
    <div>
        <h2>Дашборд</h2>
        <p>Здесь отображается дашборд.</p>
    </div>
);

const ScheduleForm = () => (
    <div>
        <h2>Расписание</h2>
        <p>Здесь отображается расписание.</p>
    </div>
);

const OrganizationForm = () => (
    <div>
        <h2>Организация</h2>
        <p>Здесь отображается информация об организации.</p>
    </div>
);

const LibraryForm = () => (
    <div>
        <h2>Библиотека</h2>
        <p>Здесь отображается библиотека.</p>
    </div>
);

const ChatForm = () => (
    <div>
        <h2>Чат</h2>
        <p>Здесь отображается чат.</p>
    </div>
);

const ActivityForm = () => (
    <div>
        <h2>Активности</h2>
        <p>Здесь отображаются активности.</p>
    </div>
);

const SettingsForm = () => (
    <div>
        <h2>Настройки</h2>
        <p>Здесь отображаются настройки.</p>
    </div>
);

const SupportForm = () => (
    <div>
        <h2>Поддержка</h2>
        <p>Здесь отображается поддержка.</p>
    </div>
);

const Aside = () => {
    const [activeForm, setActiveForm] = useState("dashboard"); // По умолчанию активен "Дашборд"

    const renderForm = () => {
        switch (activeForm) {
            case "dashboard":
                return <DashboardForm />;
            case "schedule":
                return <ScheduleForm />;
            case "organization":
                return <OrganizationForm />;
            case "library":
                return <LibraryForm />;
            case "chat":
                return <ChatForm />;
            case "activity":
                return <ActivityForm />;
            case "settings":
                return <SettingsForm />;
            case "support":
                return <SupportForm />;
            default:
                return <p>Выберите пункт меню, чтобы увидеть содержимое.</p>;
        }
    };

    return (
        <div style={{ display: "flex" }}>
            <aside>
                <h1>Hexlet LMS</h1>
                <nav>
                    <ul>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("dashboard")}
                                className={activeForm === "dashboard" ? "active" : ""}
                            >
                                <img src={dashBoardIcon} alt="Дашборд" />
                                <span>Дашборд</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("schedule")}
                                className={activeForm === "schedule" ? "active" : ""}
                            >
                                <img src={scheduleIcon} alt="Расписание" />
                                <span>Расписание</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("organization")}
                                className={activeForm === "organization" ? "active" : ""}
                            >
                                <img src={organizationIcon} alt="Организация" />
                                <span>Организация</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("library")}
                                className={activeForm === "library" ? "active" : ""}
                            >
                                <img src={libraryIcon} alt="Библиотека" />
                                <span>Библиотека</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("chat")}
                                className={activeForm === "chat" ? "active" : ""}
                            >
                                <img src={chatIcon} alt="Чат" />
                                <span>Чат</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("activity")}
                                className={activeForm === "activity" ? "active" : ""}
                            >
                                <img src={activityIcon} alt="Активности" />
                                <span>Активности</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("settings")}


                                className={activeForm === "settings" ? "active" : ""}
                            >
                                <img src={settingsIcon} alt="Настройки" />
                                <span>Настройки</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                onClick={() => setActiveForm("support")}
                                className={activeForm === "support" ? "active" : ""}
                            >
                                <img src={supportIcon} alt="Поддержка" />
                                <span>Поддержка</span>
                            </a>
                        </li>
                    </ul>
                </nav>
                <div class="profile-button">
  <img src={avatar} alt="Profile Picture" />
  <div class="profile-info">
    <span class="profile-name">Проверка. </span>
    <span class="profile-role">Администратор</span>
  </div>
</div>


<ToggleTheme style={{ marginTop: "30px" }} />

            </aside>
            <main style={{ marginLeft: "250px", padding: "20px", flex: 1 }}>
                {renderForm()}
            </main>
        </div>
    );
};

export default Aside;
