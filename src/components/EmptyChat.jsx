import { MonitorSmartphone, Lock, FileText, UserPlus } from 'lucide-react';

const EmptyChat = () => {
  return (
    <div className="empty-chat-container">
      <div className="empty-chat-content">
        <div className="empty-chat-graphic">
          <MonitorSmartphone size={100} strokeWidth={1} className="graphic-icon" />
        </div>
        <h2>Descarga WhatsApp para Windows</h2>
        <p>Obtén funciones adicionales, como llamadas y videollamadas, compartir pantalla y más.</p>
        <button className="download-btn">Descargar</button>
      </div>
      
      <div className="empty-chat-actions">
        <div className="action-item">
          <div className="action-icon">
            <FileText size={18} />
          </div>
          <span>Enviar documento</span>
        </div>
        <div className="action-item">
          <div className="action-icon">
            <UserPlus size={18} />
          </div>
          <span>Añadir contacto</span>
        </div>
      </div>
    </div>
  );
};

export default EmptyChat;
