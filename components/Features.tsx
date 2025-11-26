import React from 'react';
import { FEATURES } from '../constants';
import { Award, Users, Ticket } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-brand-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wide mb-4">
              <Award size={14} />
              <span>Cadastur Certificado</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Por que viajar com a <span className="text-brand-600">BE Travel</span>?
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              A <strong>BE Travel</strong> possui certificação junto ao <strong>Ministério do Turismo</strong> e oferece um atendimento seguro, rápido e personalizado, com foco total em qualidade e economia para nossos clientes.
            </p>

            {/* Stats Block */}
            <div className="flex flex-wrap gap-8 mb-10 pb-8 border-b border-brand-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">+1.500</p>
                  <p className="text-sm text-gray-500 font-medium">Clientes Atendidos</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600">
                  <Ticket size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">+4.000</p>
                  <p className="text-sm text-gray-500 font-medium">Passagens Emitidas</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 hover:border-brand-300 transition-colors">
                  <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative flex justify-center lg:justify-end">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/50 rounded-full blur-3xl -z-10"></div>
             
             {/* Owners Grid */}
             <div className="relative grid grid-cols-2 gap-4 max-w-lg">
                <div className="flex flex-col gap-2 mt-12">
                   <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[3/4] group">
                      <img 
                        src="https://i.imgur.com/eqtosnL.jpeg" 
                        alt="Matheus - Sócio BE Travel" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://ui-avatars.com/api/?name=Matheus&background=556397&color=fff";
                        }}
                      />
                      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                        <p className="text-white font-semibold text-sm">Matheus</p>
                        <p className="text-brand-100 text-xs">Consultor de Viagens</p>
                      </div>
                   </div>
                </div>

                <div className="flex flex-col gap-2">
                   <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[3/4] group">
                      <img 
                        src="https://i.imgur.com/2VytYOC.png" 
                        alt="Maxcileida - Sócia BE Travel" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://ui-avatars.com/api/?name=Maxcileida&background=556397&color=fff";
                        }}
                      />
                       <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                        <p className="text-white font-semibold text-sm">Maxcileida</p>
                        <p className="text-brand-100 text-xs">Consultora de Viagens</p>
                      </div>
                   </div>
                </div>
                
                {/* Decorative Badge */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg border border-brand-100 whitespace-nowrap z-10">
                  <p className="text-brand-600 font-bold text-sm">Sócios Fundadores</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};