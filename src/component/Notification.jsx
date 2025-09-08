import React, { useEffect, useState} from 'react';
import { NotificationItems} from './NotificationITems';




export const Notification = () =>{

    const [notificationItems, setNotificationItems] = useState([]);

    const fetchNotifications = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        notifications: [
          { text: "New message from John" },
          { text: "Your order has been shipped" },
        ],
      });
    }, 1000);
  });
};

    useEffect(()=>{

        fetchNotifications().then((response =>{
            console.log(response);
            setNotificationItems(response.notifications);
        }))

    },[]);

   const handleonChange = (notification ) =>{
        const removedItem = notificationItems.filter((item) =>{
             return item.text != notification.text
        });
        console.log(removedItem);
        setNotificationItems(removedItem);

   }

   useEffect(() =>{

      const timer = setTimeout(() => {
      if (notificationItems.length > 0) {
        setNotificationItems((prevItems) => prevItems.slice(1)); // Remove the first item
      }
    }, 1000);

    return () => clearTimeout(timer);

   },[notificationItems])

    return (
        <React.Fragment>
            {/* <div>hello world</div> */}
            { notificationItems && notificationItems.map((notification =>
                <NotificationItems notification = {notification} handleChange = {()=> {handleonChange(notification)}}/>
                  ))
        }
        </React.Fragment>
    )



}

export default Notification;