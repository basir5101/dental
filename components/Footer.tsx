
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <i className="fas fa-tooth text-2xl text-blue-500"></i>
              <span className="text-2xl font-bold">Sonrisa Real</span>
            </div>
            <p className="text-gray-400">
              Cuidamos de tu sonrisa con la pasión y el rigor que te mereces. Ven a visitarnos y descubre una nueva forma de ir al dentista.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-tiktok"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-blue-500 transition-colors">Inicio</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">Nuestra Clínica</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition-colors">Servicios</a></li>
              <li><a href="#team" className="hover:text-blue-500 transition-colors">Equipo Médico</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Servicios Destacados</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Implantología Dental</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Invisalign® Madrid</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Diseño de Sonrisa</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Blanqueamiento LED</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Dentista Infantil</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contacto Directo</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <i className="fas fa-phone-alt text-blue-500 mt-1"></i>
                <span>900 000 000</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-envelope text-blue-500 mt-1"></i>
                <span>cita@sonrisareal.com</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-map-marker-alt text-blue-500 mt-1"></i>
                <span>Calle Mayor 123, Madrid</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 Clínica Dental Sonrisa Real. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Aviso Legal</a>
            <a href="#" className="hover:text-white">Privacidad</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
