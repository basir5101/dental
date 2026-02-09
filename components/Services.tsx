
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Nuestros Servicios</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-6">Soluciones integrales para tu salud bucal</h3>
          <p className="text-lg text-gray-600">
            Utilizamos las técnicas más innovadoras para ofrecerte resultados excepcionales en cada especialidad odontológica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <i className={`fas ${service.icon} text-2xl`}></i>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="text-blue-600 font-semibold flex items-center gap-2 hover:underline">
                Saber más <i className="fas fa-chevron-right text-xs"></i>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-900 rounded-3xl p-12 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h4 className="text-3xl font-bold mb-4">¿Necesitas una urgencia?</h4>
              <p className="text-blue-100 text-lg">Atendemos urgencias dentales en el mismo día. Llámanos sin compromiso.</p>
            </div>
            <a 
              href="tel:+34900000000" 
              className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-xl hover:bg-blue-50 transition-colors flex items-center gap-3"
            >
              <i className="fas fa-phone-alt"></i> 900 000 000
            </a>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400 rounded-full -ml-24 -mb-24 opacity-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Services;
