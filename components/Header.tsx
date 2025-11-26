import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 h-10 md:h-12 relative flex items-center justify-between">
        
        {/* Centered Logo */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img 
            src="https://i.imgur.com/5Nr6sIC.png" 
            alt="BE Travel Logo" 
            className="h-24 w-auto object-contain transition-all duration-300"
          />
        </div>

        {/* Desktop Nav - Pushed to right */}
        <nav className="hidden md:flex items-center gap-8 ml-auto">
          {['Destinos', 'Pacotes', 'Contato'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="font-medium hover:text-brand-300 transition-colors text-white"
            >
              {item}
            </a>
          ))}
          <button className={`px-5 py-2 rounded-full font-semibold transition-all ${isScrolled ? 'bg-brand-600 text-white hover:bg-brand-500' : 'bg-white text-brand-900 hover:bg-gray-100'}`}>
            Minha Conta
          </button>
        </nav>
      </div>
    </header>
  );
};