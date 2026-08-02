import { MessageSquare, CircleDashed, Users, Settings, User } from 'lucide-react';
import { useContext } from 'react';
import { ChatContext } from '../context/ChatContext';

const AppNavBar = () => {
  const { user } = useContext(ChatContext);
  
  return (
    <div className="app-navbar">
      <div className="nav-top">
        <button className="nav-btn active"><MessageSquare size={20} /></button>
        <button className="nav-btn"><CircleDashed size={20} /></button>
        <button className="nav-btn"><Users size={20} /></button>
      </div>
      <div className="nav-bottom">
        <button className="nav-btn"><Settings size={20} /></button>
        <div className="nav-profile-pic">
          {user ? user.charAt(0).toUpperCase() : 'U'}
        </div>
      </div>
    </div>
  );
};

export default AppNavBar;
