import React from 'react';

export const NotificationItems = (props) =>{
    const { notification, handleChange } = props;
    console.log(notification, 'from child')
    return (
        <React.Fragment>
           {notification && ( <div><div>{notification.text}</div>
            <button onClick={handleChange}>X</button>
            </div>)}
        </React.Fragment>
    )
}

export default NotificationItems;