// import React, { useEffect, useState } from 'react'
// import Stomp from "stompjs";
// import SockJS from "sockjs-client";

// function User() {
//     const [messages, setMessages] = useState([]); // List of messages
//       const [message, setMessage] = useState(""); // Current input message
//       const [client, setClient] = useState(null); // Stomp client
    
  
//     useEffect(() => {
//        const socket = new SockJS("http://localhost:8080/ws");
//        const stompClient = Stomp.over(socket);
     
//        stompClient.connect({}, () => {
//          stompClient.subscribe("/topic/message", (response) => {
//            const receivedMessage = response.body; // Message from the server
//            setMessages((prevMessages) => [...prevMessages, receivedMessage]);
//          });
//        });
     
//        setClient(stompClient); // Save the client for sending messages
     
//        return () => {
//          //stompClient.disconnect(); // Cleanup subscription on unmount
//        };
//      }, []);
//      // Handle input change
//      const handleInputChange = (event) => {
//        setMessage(event.target.value);
//      };
   
//      // Handle sending the message
//      const sendMessage = () => {
//        if (client && message.trim()) {
        
//          client.send("/app/sendMessage", {}, message); // Send message to server
//          setMessage(""); // Clear input field
//        }
//      };
   
//      return (
//        <div className="App">
//          <h1>Real-Time Notification System</h1>
        
//          <div>
//            <h2>Messages</h2>
//            <ul>
//              {messages.map((msg, index) => (
//                <li key={index}>{msg}</li>
//              ))}
//            </ul>
//          </div>
//        </div>
//   )

// }

// export default User
