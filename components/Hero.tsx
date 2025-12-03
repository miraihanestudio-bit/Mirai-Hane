
import React from 'react';

const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/miraihane/1920/1080')` }}>
        <div className="absolute inset-0 bg-ivory/80 backdrop-brightness-110"></div>
        <div className="text-center z-10 px-4">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-warm-black leading-tight mb-4 animate-fade-in">
              Diseño que respira
            </h1>
            <p className="text-lg md:text-xl text-warm-black/80 mb-8 animate-fade-in animation-delay-200">
              para marcas que sienten
            </p>
            <a 
              href="#contacto" 
              onClick={(e) => handleScrollTo(e, '#contacto')}
              className="inline-block bg-transparent border border-soft-gold text-soft-gold font-sans uppercase tracking-widest text-sm px-8 py-3 hover:bg-soft-gold hover:text-ivory transition-all duration-300 animate-fade-in animation-delay-400">
              Crear mi identidad
            </a>
        </div>
    </section>
  );
};

export default Hero;
