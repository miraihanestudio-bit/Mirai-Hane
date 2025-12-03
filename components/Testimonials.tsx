
import React from 'react';
import { type Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "El proceso fue tan calmado y enriquecedor como el resultado final. Claudia capturó la esencia de nuestra marca con una sensibilidad única. Es diseño que realmente respira.",
    author: "Ana García",
    company: "Fundadora de Alma Botánica"
  },
  {
    id: 2,
    quote: "Nunca imaginé que crear una identidad visual pudiera ser una experiencia tan libre de estrés. Mirai Hane nos guió con elegancia y el resultado superó todas nuestras expectativas.",
    author: "Luis Fernández",
    company: "Director de Silencio Libros"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 md:py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-12">Marcas que sienten</h2>
            <div className="space-y-12">
              {testimonials.map((testimonial, index) => (
                  <blockquote key={testimonial.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                      <p className="text-xl md:text-2xl font-serif text-warm-black/80 italic leading-relaxed mb-6">
                          “{testimonial.quote}”
                      </p>
                      <footer className="text-warm-black/70">
                          {testimonial.author} — <span className="text-soft-gold">{testimonial.company}</span>
                      </footer>
                  </blockquote>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
