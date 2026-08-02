import { useContext, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChatContext } from '../context/ChatContext';
import MessageBubble from '../components/MessageBubble';
import ChatInput from '../components/ChatInput';
import { ArrowLeft } from 'lucide-react';
import { getColorFromName } from '../utils';

const ChatWindow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { chats, sendMessage } = useContext(ChatContext);
  const messagesEndRef = useRef(null);

  const chat = chats.find(c => c.id === parseInt(id));
  const colorPair = chat ? getColorFromName(chat.name) : { bg: '', text: '' };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  if (!chat) {
    return <div className="not-found">Chat no encontrado</div>;
  }

  const handleSend = (text) => {
    sendMessage(id, text);
  };

  return (
    <div className="chat-window-container">
      <header className="chat-window-header">
        <button className="icon-btn mobile-only-btn" onClick={() => navigate('/chats')}>
          <ArrowLeft size={24} />
        </button>
        <div 
          className="avatar"
          style={{ backgroundColor: colorPair.bg, color: colorPair.text }}
        >
          {chat.name.charAt(0).toUpperCase()}
        </div>
        <h2>{chat.name}</h2>
      </header>
      
      <div className="messages-area">
        {chat.messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default ChatWindow;
