
import React from 'react';

const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-4">
      {/* Call Button (only visible on small screens) */}
      <a 
        href="tel:+34900000000"
        className="md:hidden w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <i className="fas fa-phone-alt text-2xl"></i>
      </a>
      
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/34600000000"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce-slow"
        style={{ animation: 'bounce 3s infinite' }}
      >
        <i className="fab fa-whatsapp text-3xl"></i>
        <span className="absolute right-16 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-bold shadow-md whitespace-nowrap opacity-0 md:group-hover:opacity-100 transition-opacity pointer-events-none border border-gray-100">
          ¿En qué puedo ayudarte?
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
