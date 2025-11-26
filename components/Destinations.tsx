import React from 'react';
import { DESTINATIONS } from '../constants';
import { MapPin } from 'lucide-react';

export const Destinations: React.FC = () => {
  return (
    <section id="destinations" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold tracking-wider uppercase text-sm">Nosso Feed</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Experiências em Tempo Real</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Conexões reais, momentos inesquecíveis. Veja o mundo através dos olhos dos nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest) => {
            // Apply zoom to Cinthia e Kelvin (id 2) and Dayane (id 3) to hide logo
            const needsZoom = dest.id === 2 || dest.id === 3;
            
            return (
              <div key={dest.id} className="group relative h-80 rounded-3xl overflow-hidden shadow-xl cursor-pointer bg-slate-900">
                {/* Image */}
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 opacity-90 group-hover:opacity-100 ${needsZoom ? 'scale-110 group-hover:scale-125' : 'scale-100 group-hover:scale-110'}`}
                />
                
                {/* Gradient Overlay - Always visible at bottom for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity duration-300"></div>

                {/* Hover Overlay - Full glass effect on hover */}
                <div className="absolute inset-0 bg-brand-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl font-bold text-white leading-tight drop-shadow-lg">{dest.name}</h3>
                    <div className="flex items-center gap-2 text-brand-200">
                      <MapPin size={16} />
                      <span className="text-sm font-medium">{dest.country}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};