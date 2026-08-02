import { useContext, useState } from 'react';
import { ChatContext } from '../context/ChatContext';
import ContactItem from '../components/ContactItem';
import { PlusSquare, MoreVertical, Search, X } from 'lucide-react';

const ChatList = () => {
  const { chats } = useContext(ChatContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.messages.some(msg => msg.text.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="chatlist-container">
      <header className="chatlist-header">
        <h2>WhatsApp</h2>
        <div className="header-actions">
          <button className="icon-btn"><PlusSquare size={20} /></button>
          <button className="icon-btn"><MoreVertical size={20} /></button>
        </div>
      </header>
      
      <div className="chatlist-search-container">
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="buscar..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="icon-btn clear-search-btn" onClick={() => setSearchTerm('')}>
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="chatlist-filters">
        <button className="filter-pill active">Todos</button>
        <button className="filter-pill">No leídos</button>
        <button className="filter-pill">Favoritos</button>
      </div>
      
      <div className="chats">
        {filteredChats.length > 0 ? (
          filteredChats.map(chat => (
            <ContactItem key={chat.id} chat={chat} />
          ))
        ) : (
          <div className="no-chats-found">
            <p>No se encontró ningún chat,<br/>contacto ni mensaje.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatList;
