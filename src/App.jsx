import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { ChatProvider, ChatContext } from './context/ChatContext';
import Login from './pages/Login';
import ChatLayout from './pages/ChatLayout';
import ChatWindow from './pages/ChatWindow';
import EmptyChat from './components/EmptyChat';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(ChatContext);
  if (!user) return <Navigate to="/" replace />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route 
        path="/chats" 
        element={
          <ProtectedRoute>
            <ChatLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<EmptyChat />} />
        <Route path=":id" element={<ChatWindow />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ChatProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          {}
          <div className="app-background-stripe"></div>
          <div className="app-container">
            <AppRoutes />
          </div>
        </div>
      </BrowserRouter>
    </ChatProvider>
  );
}

export default App;
