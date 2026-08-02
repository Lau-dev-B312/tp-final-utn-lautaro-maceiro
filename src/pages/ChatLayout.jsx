import { Outlet, useParams } from 'react-router-dom';
import ChatList from './ChatList';
import AppNavBar from '../components/AppNavBar';

const ChatLayout = () => {
  const { id } = useParams();

  const isChatActive = !!id;

  return (
    <div className={`chat-layout ${isChatActive ? 'is-chat-active' : ''}`}>
      <div className="layout-navbar-column">
        <AppNavBar />
      </div>
      <div className="layout-sidebar">
        <ChatList />
      </div>
      <div className="layout-main">
        <Outlet />
      </div>
    </div>
  );
};

export default ChatLayout;
