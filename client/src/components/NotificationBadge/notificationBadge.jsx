// NotificationBadge.jsx
// <NotificationBadge className="chat__count" count={unreadUsersCount} /> пример
import React from 'react';
const NotificationBadge = ({ count , className }) => {
    return (
        <span className={className}>
            {count > 9 ? '9+' : count}
        </span>
    );
};

export default NotificationBadge;