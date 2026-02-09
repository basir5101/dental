import React from "react";
import { TESTIMONIALS } from "../constants";

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">
            Testimonios
          </h2>
          <h3 className="text-4xl font-bold text-gray-900">
            Lo que dicen nuestros pacientes
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{t.author}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    Paciente verificado
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Valoración media de 4.9/5 basada en más de 200 reseñas en Google
          </p>
          <div className="inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-sm border border-gray-100">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_\G_logo.svg"
              alt="Google"
              className="w-5 h-5"
            />
            <span className="font-bold text-gray-700">
              Ver todas las reseñas en Google
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
