import { useNavigate } from 'react-router-dom';
import { getColorFromName } from '../utils';

const ContactItem = ({ chat }) => {
  const navigate = useNavigate();
  const lastMessage = chat.messages[chat.messages.length - 1];
  const colorPair = getColorFromName(chat.name);

  return (
    <div className="contact-item" onClick={() => navigate(`/chats/${chat.id}`)}>
      <div 
        className="contact-avatar" 
        style={{ backgroundColor: colorPair.bg, color: colorPair.text }}
      >
        {chat.name.charAt(0).toUpperCase()}
      </div>
      <div className="contact-info">
        <div className="contact-header">
          <span className="contact-name">{chat.name}</span>
          <span className="contact-time">{lastMessage?.time || ''}</span>
        </div>
        <p className="contact-last-message">
          {lastMessage?.text || 'No hay mensajes'}
        </p>
      </div>
    </div>
  );
};

export default ContactItem;
