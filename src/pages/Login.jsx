import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChatContext } from '../context/ChatContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const { login } = useContext(ChatContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username);
      navigate('/chats');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Bienvenido a WhatsApp</h1>
        <p>Ingresa tu nombre para continuar</p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Nombre de usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <button type="submit">Entrar</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
