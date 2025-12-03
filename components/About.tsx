
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-4 text-center">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-center text-warm-black/70 max-w-2xl mx-auto mb-12 font-light tracking-wide">{children}</p>
);

const About: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="w-full lg:w-5/12 animate-fade-in-up">
            <img 
              src="https://picsum.photos/seed/claudia/800/1000" 
              alt="Claudia Sánchez Saavedra" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="w-full lg:w-7/12 text-left animate-fade-in-up animation-delay-200">
            <h3 className="font-serif text-3xl text-warm-black mb-4">Claudia Sánchez Saavedra</h3>
            <p className="text-soft-gold mb-6 tracking-widest uppercase text-sm">Diseñadora de identidad visual</p>
            <div className="space-y-4 text-warm-black/80 font-light leading-relaxed">
              <p>
                Creo identidad visual desde la calma. Mi proceso es un refugio del ruido digital, un espacio para encontrar la belleza en lo sencillo y lo esencial. Para mí, el diseño es contemplativo, un acto de escuchar profundamente la esencia de una marca para traducirla en una expresión visual que sea a la vez emocional y funcional.
              </p>
              <p>
                Tu marca es un alma, no solo un logo. Mi misión es crear una identidad que respire, que conecte y que transmita paz y autenticidad en cada trazo. Trabajo para quienes valoran la elegancia silenciosa y un diseño que se siente como arte funcional.
              </p>
            </div>
            <a href="#portfolio" className="inline-block mt-8 text-soft-gold border-b border-soft-gold hover:border-warm-black hover:text-warm-black transition-colors duration-300 tracking-wider">
              Explorar portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
