import type { ReactNode } from 'react';

interface WhatsAppChatProps {
  children: ReactNode;
}

export default function WhatsAppChat({ children }: WhatsAppChatProps) {
  return (
    <div className="whatsapp-chat">
      <div className="whatsapp-chat__header">
        <div className="whatsapp-chat__header-avatar">
          <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
        </div>
        <div className="whatsapp-chat__header-info">
          <div className="whatsapp-chat__header-name">
            MNS Official <span className="whatsapp-chat__verified">✓</span>
          </div>
          <div className="whatsapp-chat__header-status">verified business account</div>
        </div>
      </div>
      <div className="whatsapp-chat__body">
        {children}
      </div>
    </div>
  );
}
