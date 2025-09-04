// // import { useState } from 'react'
// // import Stomp from 'stompjs'
// // import Socket from 'sockjs-client'
// // import './App.css'
// // import SockJS from 'sockjs-client';

// // function App() {
// //    const [messages, setmessages] = useState([]);
// //    const [message, setmessage] = useState('');

// //    useEffect(() => {
// //     const socket=new SockJS('http:/localhost:/8080/ws');
// //     const client =Stomp.over(socket);

// //     client.connect({},()=>{
// //       client.subscribe('/topic/message',(message)=>{
// //       client.receivedMessage=JSON.parse(message.body);
// //       setmessages((prevMessages)=>[...prevMessages,receivedMessage]);
// //       })
// //     });
  
// //    setmessage(client);

// //    return()=>{
// //     client.disconnect();
// //    }

// //    }, []);


// //   return (
// //     <>
     
// //     </>
// //   )
// // }

// // export default App

// import { useState, useEffect } from "react";
// import Stomp from "stompjs";
// import SockJS from "sockjs-client";
// import "./App.css";


// function App() {
//   const [messages, setMessages] = useState([]); // List of messages
//   const [message, setMessage] = useState(""); // Current input message
//   const [client, setClient] = useState(null); // Stomp client

//   // useEffect(() => {
//   //   // Establish WebSocket connection
//   //   const socket = new SockJS("http://localhost:8080/ws");
//   //   const stompClient = Stomp.over(socket);

//   //   stompClient.connect({}, () => {
//   //     // Subscribe to the /topic/message endpoint
//   //     stompClient.subscribe("/topic/message", (response) => {
//   //       const receivedMessage = response.body; // Message sent by server
//   //       setMessages((prevMessages) => [...prevMessages, receivedMessage]); // Add new message to the list
//   //     });
//   //   });

//   //   setClient(stompClient); // Save client for sending messages

//   //   return () => {
//   //     // Disconnect client on component unmount
//   //     //stompClient.disconnect();
//   //   };
//   // }, []);

//   useEffect(() => {
//     const socket = new SockJS("http://localhost:8080/ws");
//     const stompClient = Stomp.over(socket);
  
//     stompClient.connect({}, () => {
//       stompClient.subscribe("/topic/message", (response) => {
//         const receivedMessage = response.body; // Message from the server
//         console.log("Received message:", receivedMessage); 
//         setMessages((prevMessages) => [...prevMessages, receivedMessage]);
//       });
//     });
  
//     setClient(stompClient); 
  
//     return () => {
//       stompClient.disconnect(); // Cleanup subscription on unmount
//     };
//   }, []);

//   // Handle input change
//   const handleInputChange = (event) => {
//     setMessage(event.target.value);
//   };

//   // Handle sending the message
//   const sendMessage = () => {
//     if (client && message.trim()) {
     
//       client.send("/app/sendMessage", {}, message); // Send message to server
//       setMessage(""); // Clear input field
//     }
//   };

//   return (
//     <div className="App">
     
//       <h1>Real-Time Notification System</h1>
      
//       <div>
//         <input
//           type="text"
//           placeholder="Type a message"
//           value={message}
//           onChange={handleInputChange}
//         />
//         <button onClick={sendMessage}>Send</button>
//       </div>
//       <div>
//         <h2>Messages</h2>
//         <ul>
//           {messages.map((msg, index) => (
//             <li key={index}>{msg}</li>
//           ))}
//         </ul>
//       </div>
     
//     </div>
//   );
// }

// export default App;

// import { useState, useEffect } from "react";
// import Stomp from "stompjs";
// import SockJS from "sockjs-client";
// import "./App.css";

// function App() {
//  // const [messages, setMessages] = useState([]); 
//  const [messages, setMessages] = useState(() => {
//   // Retrieve messages from localStorage on initial load
//   const storedMessages = localStorage.getItem("messages");
//   return storedMessages ? JSON.parse(storedMessages) : [];
// });
//   const [message, setMessage] = useState(""); // Current input message
//   const [client, setClient] = useState(null); // Stomp client

//   useEffect(() => {
//     const socket = new SockJS("http://localhost:8080/ws");
//     const stompClient = Stomp.over(socket);

//     stompClient.connect({}, () => {
//       // stompClient.subscribe("/topic/message", (response) => {
//       //   const receivedMessage = response.body;
//       //   //console.log("Received message:", receivedMessage);

       
//       //   setMessages((prevMessages) => {
//       //     if (prevMessages.includes(receivedMessage)){

//       //       localStorage.setItem("messages", JSON.stringify(prevMessages)); 
//       //       return prevMessages;
//       //     }
//     //    localStorage.setItem("messages", JSON.stringify([...prevMessages,receivedMessage])); 
//     //       return [...prevMessages, receivedMessage];
//     //     });
//     //   });
//     // });
//       stompClient.subscribe("/topic/message", (response) => {
//   let receivedMessage;
//   try {
//     receivedMessage = JSON.parse(response.body).content; // if backend sends JSON
//   } catch (e) {
//     receivedMessage = response.body; // fallback if plain text
//   }

//   setMessages((prevMessages) => {
//     const updated = [...prevMessages, receivedMessage];
//     localStorage.setItem("messages", JSON.stringify(updated));
//     return updated;
//   });
// });
    

            
         

//     setClient(stompClient);
//     // localStorage.clear();


//     return () => {
//       if (stompClient && stompClient.connected) {
//         stompClient.disconnect(() => {
//           console.log("Disconnected from WebSocket");
//         });
//       } else {
//         console.log("WebSocket was not connected");
//       }
//     };
//   }, []); 

//   const handleInputChange = (event) => {
//     setMessage(event.target.value);
//   };

//   const sendMessage = () => {
//     if (client && message.trim()) {
//       client.send("/app/sendMessage", {}, message); // Send message to server
//       setMessage(""); // Clear input field
//     }
//   };

//   return (
//     <div className="App  bg-purple-400">
//       <h1>Real-Time Notification System</h1>
//       <div>
//         <input className="text-black font-mono border-2 p-2 m-2 rounded-md bg-white"
//           type="text"
//           placeholder="Type a message"
//           value={message}
//           onChange={handleInputChange}
//         />
//         <button  onClick={sendMessage}
//         className="bg-red-300"
//         >Send</button>
//       </div>
//       <div>
//         <h2 className="bg-orange-300">Messages</h2>
//         <ul>
//           {messages.map((msg, index) => (
//             <li className="text-gray-950" key={index}>{msg}</li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }
// }
// export default App;

import { useState, useEffect } from "react";
import Stomp from "stompjs";
import SockJS from "sockjs-client";
import "./App.css";

function App() {
  const [messages, setMessages] = useState(() => {
    const storedMessages = localStorage.getItem("messages");
    return storedMessages ? JSON.parse(storedMessages) : [];
  });
  const [message, setMessage] = useState("");
  const [client, setClient] = useState(null);

  useEffect(() => {
    const socket = new SockJS("http://localhost:8080/ws");
    const stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
      stompClient.subscribe("/topic/message", (response) => {
        let receivedMessage;
        try {
          receivedMessage = JSON.parse(response.body).content; // if backend sends JSON
        } catch (e) {
          receivedMessage = response.body; // fallback if plain text
        }

        setMessages((prevMessages) => {
          const updated = [...prevMessages, receivedMessage];
          localStorage.setItem("messages", JSON.stringify(updated));
          return updated;
        });
      });
    });

    setClient(stompClient);

    return () => {
      if (stompClient && stompClient.connected) {
        stompClient.disconnect(() => {
          console.log("Disconnected from WebSocket");
        });
      }
    };
  }, []);

  const handleInputChange = (event) => {
    setMessage(event.target.value);
  };

  const sendMessage = () => {
    if (client && message.trim()) {
      client.send("/app/sendMessage", {}, message);
      setMessage("");
    }
  };

  return (
    <div className="App bg-purple-400">
      <h1>Real-Time Notification System</h1>
      <div>
        <input
          className="text-black font-mono border-2 p-2 m-2 rounded-md bg-white"
          type="text"
          placeholder="Type a message"
          value={message}
          onChange={handleInputChange}
        />
        <button
          onClick={sendMessage}
          className="bg-red-300 p-2 rounded-md"
        >
          Send
        </button>
      </div>
      <div>
        <h2 className="bg-orange-300">Messages</h2>
        <ul>
          {messages.map((msg, index) => (
            <li className="text-gray-950" key={index}>
              {msg}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

