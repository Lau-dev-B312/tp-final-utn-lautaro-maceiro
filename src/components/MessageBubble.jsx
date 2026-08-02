const MessageBubble = ({ message }) => {
  const isMe = message.sender === 'me';
  
  return (
    <div className={`message-row ${isMe ? 'message-right' : 'message-left'}`}>
      <div className={`message-bubble ${isMe ? 'bubble-me' : 'bubble-other'}`}>
        {!isMe && <span className="message-sender">{message.sender}</span>}
        <p className="message-text">{message.text}</p>
        <span className="message-time">{message.time}</span>
      </div>
    </div>
  );
};

export default MessageBubble;
