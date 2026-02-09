
import React from 'react';
import { TEAM } from '../constants';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Profesionales</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Un equipo de expertos comprometidos con tu bienestar</h3>
            <p className="text-lg text-gray-600">
              Contamos con especialistas en todas las áreas de la odontología, formados continuamente para aplicar las últimas tendencias del sector.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map((member) => (
            <div key={member.id} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-900 hover:bg-blue-600 hover:text-white transition-all">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-900 hover:bg-blue-600 hover:text-white transition-all">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h4>
              <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
              <p className="text-gray-500 text-sm">{member.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
