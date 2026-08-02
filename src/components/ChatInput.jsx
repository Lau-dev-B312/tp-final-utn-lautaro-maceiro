import { useState } from 'react';
import { Send } from 'lucide-react';

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <form className="chat-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe un mensaje"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="chat-input"
      />
      <button type="submit" className="send-btn" disabled={!text.trim()}>
        <Send size={20} />
      </button>
    </form>
  );
};

export default ChatInput;
