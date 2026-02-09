
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=2070" 
                alt="Nuestra Clínica" 
                className="w-full h-auto"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-100 rounded-2xl -z-10"></div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-50 rounded-full -z-10"></div>
            
            <div className="absolute bottom-6 right-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl max-w-xs transform translate-y-12 md:translate-y-0">
              <p className="italic text-lg mb-2">"Nuestra misión es cuidar de tu salud bucodental con la tecnología más avanzada y un trato familiar."</p>
              <p className="font-bold text-sm uppercase">— Dra. Elena García</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Sobre Nosotros</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Expertos en odontología avanzada con alma</h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              En Clínica Dental Sonrisa Real llevamos más de 15 años transformando sonrisas. No solo nos preocupamos por la estética, sino por la salud integral de cada uno de nuestros pacientes. 
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Contamos con unas instalaciones modernas equipadas con la última tecnología diagnóstica y terapéutica para asegurar tratamientos precisos, rápidos y sobre todo, sin dolor.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: 'fa-check-circle', title: 'Tecnología 3D', desc: 'Diagnóstico preciso con escáner intraoral.' },
                { icon: 'fa-check-circle', title: 'Financiación a medida', desc: 'Hasta 24 meses sin intereses.' },
                { icon: 'fa-check-circle', title: 'Trato Cercano', desc: 'Cada paciente es único para nosotros.' },
                { icon: 'fa-check-circle', title: 'Garantía de Calidad', desc: 'Materiales de primer nivel europeo.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <i className={`fas ${item.icon} text-blue-600 mt-1`}></i>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#team" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                Conoce a nuestro equipo médico <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
