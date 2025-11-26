import React from 'react';
import { ShieldCheck, CheckCircle, FileText, Heart } from 'lucide-react';
import { Destination, Review, Feature } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: "Julia",
    country: "Machu Picchu, Peru",
    price: "",
    image: "https://i.imgur.com/8uLYvoi.png",
    rating: 5.0,
    duration: ""
  },
  {
    id: 2,
    name: "Cinthia e Kelvin",
    country: "Fernando de Noronha",
    price: "",
    image: "https://i.imgur.com/3oISkIs.png",
    rating: 5.0,
    duration: ""
  },
  {
    id: 3,
    name: "Dayane",
    country: "Suíça",
    price: "",
    image: "https://i.imgur.com/Jt1Uev7.png",
    rating: 5.0,
    duration: ""
  },
  {
    id: 4,
    name: "Claudia e Luiz",
    country: "Itália",
    price: "",
    image: "https://i.imgur.com/LHC5NWG.png",
    rating: 5.0,
    duration: ""
  },
];

export const FEATURES: Feature[] = [
  {
    title: "Cotação sem Compromisso",
    description: "Planeje sua viagem ideal sem custos iniciais. Orçamentos rápidos e transparentes.",
    icon: <FileText className="w-6 h-6 text-brand-500" />
  },
  {
    title: "Fazemos seu Check-in",
    description: "Mais comodidade para você. Cuidamos de todos os trâmites do seu embarque.",
    icon: <CheckCircle className="w-6 h-6 text-brand-500" />
  },
  {
    title: "Certificação Oficial",
    description: "Agência certificada pelo Ministério do Turismo. Viaje com segurança total.",
    icon: <ShieldCheck className="w-6 h-6 text-brand-500" />
  },
  {
    title: "Atendimento Personalizado",
    description: "Foco total em qualidade e economia, com suporte dedicado do início ao fim.",
    icon: <Heart className="w-6 h-6 text-brand-500" />
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Lauro",
    role: "Cliente",
    comment: "Já comprei inúmeras passagens e reservei hotéis com o Matheus, sempre muito prático e rápido. Consegui economizar bastante grana com ele, recomendo, de muita confiança.",
    avatar: "https://i.imgur.com/dumLTcH.png"
  },
  {
    id: 2,
    name: "Julia",
    role: "Cliente",
    comment: "Super recomendo a BE Travel. Para quem nunca viajou de avião, o suporte e assistência são incríveis, da escolha das melhores rotas e horários, até os valores, que são mais baixos em comparação às companhias aéreas. Uso e recomendo para amigos, que também já compraram e ficaram satisfeitos.",
    avatar: "https://i.imgur.com/LItqnNN.png"
  },
  {
    id: 3,
    name: "Ellen",
    role: "Cliente",
    comment: "Muito obrigada por todo apoio e suporte durante a compra das passagens e a assistência prestada com muita eficiência até a data da viagem. Impecável, super recomendo!",
    avatar: "https://i.imgur.com/hrx4qZN.png"
  },
  {
    id: 4,
    name: "Luka",
    role: "Cliente",
    comment: "Atendimento personalizado, impecável e de alto nível. Sempre cotamos e compramos com o Matheus, pois é uma empresa séria que entrega confiança e excelência, sempre com o melhor preço.",
    avatar: "https://i.imgur.com/aEDLknn.png"
  }
];