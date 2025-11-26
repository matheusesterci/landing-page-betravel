import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://i.imgur.com/5Nr6sIC.png" 
                alt="BE Travel Logo" 
                className="h-24 w-auto object-contain" 
              />
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Sua agência de viagens premium. Conectando pessoas a destinos incríveis ao redor do mundo com tecnologia e paixão.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/betr4vel" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contato</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <Phone className="flex-shrink-0 text-brand-500" size={18} />
                <a href="tel:5548996062608" className="hover:text-brand-400 transition-colors">(48) 99606-2608</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="flex-shrink-0 text-brand-500" size={18} />
                <a href="tel:5541999543328" className="hover:text-brand-400 transition-colors">(41) 99954-3328</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="flex-shrink-0 text-brand-500" size={18} />
                <a href="mailto:betr4vel@gmail.com" className="hover:text-brand-400 transition-colors">betr4vel@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="flex-shrink-0 text-brand-500" size={18} />
                <a href="https://instagram.com/betr4vel" target="_blank" rel="noopener noreferrer" className="hover:text-brand-400 transition-colors">@betr4vel</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} BE Travel. CNPJ: 58.474.217/0001-13. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};