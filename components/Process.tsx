
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-4 text-center">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-center text-warm-black/70 max-w-2xl mx-auto mb-12 font-light tracking-wide">{children}</p>
);

const processSteps = [
  {
    step: "01",
    title: "Inspiración",
    description: "Comenzamos con una sesión de inspiración para descubrir la esencia de tu marca a través de referencias visuales y conversación.",
  },
  {
    step: "02",
    title: "Concepto",
    description: "Desarrollamos el concepto creativo central que guiará toda la identidad visual, asegurando un enfoque coherente y auténtico.",
  },
  {
    step: "03",
    title: "Boceto IA",
    description: "Exploramos direcciones visuales con bocetos generados por IA, que luego son cuidadosamente curados y seleccionados.",
  },
  {
    step: "04",
    title: "Refinado",
    description: "Pulimos manualmente los conceptos elegidos, prestando atención a cada detalle para lograr un diseño limpio y funcional.",
  },
  {
    step: "05",
    title: "Entrega Premium",
    description: "Recibes una entrega completa con mockups, archivos listos para usar y un manual de marca para una implementación sin estrés.",
  },
];

const Process: React.FC = () => {
  return (
    <section id="proceso" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle>El Proceso</SectionTitle>
        <SectionSubtitle>
          Un proceso guiado, calmado y sin estrés, diseñado para transformar la esencia de tu marca en un refugio visual.
        </SectionSubtitle>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-warm-neutral/30 -translate-y-1/2"></div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
            {processSteps.map((item, index) => (
              <div key={item.step} className="text-center md:text-left relative animate-fade-in-up" style={{ animationDelay: `${index * 150}ms`}}>
                <div className="md:absolute md:-top-16 left-0 w-full flex justify-center md:justify-start">
                  <span className="font-serif text-5xl text-warm-neutral/50">{item.step}</span>
                </div>
                <h3 className="font-serif text-xl text-warm-black mt-2 mb-2 md:mt-0">{item.title}</h3>
                <p className="text-warm-black/70 font-light text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
