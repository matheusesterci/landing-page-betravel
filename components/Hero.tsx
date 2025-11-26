import React from 'react';
import { MessageCircle, Instagram } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-[700px] w-full flex items-center justify-center overflow-hidden pt-48">
      {/* Background Image with Cloud/Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          // Cloud image
          backgroundImage: 'url("https://images.unsplash.com/photo-1534088568595-a066f410bcda?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
        }}
      >
        {/* Overlay with brand color #556397 (brand-600) at approx 75% opacity with gradient style */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/80 to-brand-600/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium mb-6 border border-white/30 shadow-sm">
          ✨ Descubra novas experiências
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-md">
          Explore o Mundo.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-200">Viva o Momento.</span>
        </h1>
        <p className="text-lg md:text-xl text-brand-50 mb-10 max-w-2xl mx-auto drop-shadow-sm font-medium">
          Destinos exclusivos, roteiros personalizados e memórias inesquecíveis esperam por você. A BE Travel cuida de tudo.
        </p>

        {/* WhatsApp CTA instead of Search Bar */}
        <div className="flex flex-col items-center animate-fade-in-up gap-5">
          <a 
            href="https://wa.me/5548996062608?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20uma%20cota%C3%A7%C3%A3o%20de%20viagem."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white text-lg font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-green-500/30 flex items-center justify-center gap-3 transform hover:scale-105"
          >
            <MessageCircle size={24} />
            Solicitar Cotação via WhatsApp
          </a>

          <a 
            href="https://instagram.com/betr4vel" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/90 hover:text-white transition-all hover:scale-105 group"
          >
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 backdrop-blur-sm border border-white/10">
              <Instagram size={20} />
            </div>
            <span className="text-sm font-medium">@betr4vel</span>
          </a>
        </div>
        
        <p className="mt-8 mb-12 text-sm text-brand-100 opacity-80">
          Atendimento personalizado e sem compromisso.
        </p>
      </div>
    </div>
  );
};