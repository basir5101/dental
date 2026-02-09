
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Tu Sonrisa es Nuestra <span className="text-blue-400">Prioridad</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
            Ofrecemos odontología avanzada y cercana para toda la familia en el corazón de la ciudad. Vuelve a sonreír con confianza.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold text-center transition-all transform hover:scale-105 shadow-xl shadow-blue-900/20"
            >
              Pedir Cita Ahora
            </a>
            <a 
              href="#services" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold text-center transition-all"
            >
              Ver Servicios
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-lg" 
                  alt="Paciente" 
                />
              ))}
            </div>
            <p className="text-sm font-medium text-blue-100">
              Más de <span className="text-white font-bold">2.000+ pacientes</span> confían en nosotros
            </p>
          </div>
        </div>
      </div>

      {/* Stats Floating Card */}
      <div className="hidden lg:block absolute bottom-10 right-10 z-10">
        <div className="bg-white p-6 rounded-2xl shadow-2xl border border-blue-50 flex gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">15+</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Años Exp.</div>
          </div>
          <div className="w-px bg-gray-100 h-full self-stretch"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">5★</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Google Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
