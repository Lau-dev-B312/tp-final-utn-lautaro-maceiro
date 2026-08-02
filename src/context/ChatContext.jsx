import { createContext, useState } from 'react';

export const ChatContext = createContext();

const initialChats = [
  {
    id: 1,
    name: "Messi",
    avatar: "https://i.pravatar.cc/150?u=messi",
    messages: [
      { id: 1, text: "Hola! Viste el partido?", sender: "Messi", time: "10:30" },
      { id: 2, text: "Si, tremendo golazo!", sender: "me", time: "10:32" }
    ]
  },
  {
    id: 2,
    name: "Mamá",
    avatar: "https://i.pravatar.cc/150?u=mama",
    messages: [
      { id: 1, text: "Compraste pan?", sender: "Mamá", time: "09:15" }
    ]
  },
  {
    id: 3,
    name: "Grupo UTN",
    avatar: "https://i.pravatar.cc/150?u=utn",
    messages: [
      { id: 1, text: "Chicos, cuando entregamos el TP?", sender: "Juan", time: "Ayer" },
      { id: 2, text: "El finde sin falta.", sender: "Maria", time: "Ayer" }
    ]
  }
];

export const ChatProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  const [chats, setChats] = useState(initialChats);

  const login = (username) => {
    setUser(username);
  };

  const logout = () => {
    setUser(null);
  };

  const sendMessage = (chatId, text) => {
    setChats(prevChats => 
      prevChats.map(chat => {
        if (chat.id === parseInt(chatId)) {
          const newMessage = {
            id: Date.now(),
            text,
            sender: "me",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          return { ...chat, messages: [...chat.messages, newMessage] };
        }
        return chat;
      })
    );
  };

  return (
    <ChatContext.Provider value={{ user, login, logout, chats, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
};
