import React from 'react';
import { REVIEWS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-16">
          O que dizem nossos viajantes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
              <p className="text-gray-600 mb-8 italic leading-relaxed flex-grow">
                {review.comment}
              </p>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-200/60">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-xs text-brand-600 uppercase tracking-wide font-semibold">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};