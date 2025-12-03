import React, { useState, useMemo } from 'react';
import { type PortfolioItem } from '../types';
import PortfolioModal from './PortfolioModal';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-4 text-center">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-center text-warm-black/70 max-w-2xl mx-auto mb-12 font-light tracking-wide">{children}</p>
);

const portfolioItems: PortfolioItem[] = [
  { 
    id: 1, 
    imageUrl: 'https://picsum.photos/seed/port1/800/1000', 
    category: 'Branding', 
    title: 'Esencia Natural',
    description: "Un proyecto de identidad visual para una marca de cosmética orgánica. Se buscó reflejar la pureza y la conexión con la naturaleza a través de una paleta de colores tierra, tipografías elegantes y texturas orgánicas. El resultado es una marca que transmite calma y autenticidad.",
    services: ["Identidad Visual", "Packaging", "Dirección de Arte"],
    images: ['https://picsum.photos/seed/port1-1/1000/1200', 'https://picsum.photos/seed/port1-2/1000/1200', 'https://picsum.photos/seed/port1-3/1000/1200']
  },
  { 
    id: 2, 
    imageUrl: 'https://picsum.photos/seed/port2/800/800', 
    category: 'Editorial', 
    title: 'Poesía Visual',
    description: "Diseño y maquetación para una colección de poemas. El concepto se centró en la simplicidad y el espacio en blanco como un elemento narrativo más, creando un diálogo entre texto e imagen que invita a la contemplación.",
    services: ["Diseño Editorial", "Tipografía", "Ilustración"],
    images: ['https://picsum.photos/seed/port2-1/1000/1200', 'https://picsum.photos/seed/port2-2/1000/1200']
  },
  { 
    id: 3, 
    imageUrl: 'https://picsum.photos/seed/port3/800/1000', 
    category: 'Digital', 
    title: 'Calma Online',
    description: "Diseño de interfaz para una aplicación de meditación. La experiencia de usuario se diseñó para ser un refugio visual, con una navegación intuitiva, animaciones suaves y una estética minimalista que promueve la serenidad.",
    services: ["Diseño UI/UX", "Diseño de App", "Branding Digital"],
    images: ['https://picsum.photos/seed/port3-1/1000/1200', 'https://picsum.photos/seed/port3-2/1000/1200']
  },
  { 
    id: 4, 
    imageUrl: 'https://picsum.photos/seed/port4/800/800', 
    category: 'Branding', 
    title: 'Tacto Sutil',
    description: "Identidad para un estudio de cerámica artesanal. El logo y los materiales de marca se inspiraron en la imperfección perfecta (wabi-sabi) de las piezas hechas a mano, utilizando una estética limpia y texturas que evocan el tacto de la arcilla.",
    services: ["Branding", "Papelería Corporativa", "Packaging"],
    images: ['https://picsum.photos/seed/port4-1/1000/1200', 'https://picsum.photos/seed/port4-2/1000/1200', 'https://picsum.photos/seed/port4-3/1000/1200']
  },
  { 
    id: 5, 
    imageUrl: 'https://picsum.photos/seed/port5/800/1000', 
    category: 'Editorial', 
    title: 'Alma Artesana',
    description: "Dirección de arte y diseño para un libro sobre artesanos contemporáneos. El proyecto buscó capturar la esencia del trabajo manual a través de una fotografía cuidada y una maquetación que respeta el ritmo y la historia de cada creador.",
    services: ["Dirección de Arte", "Diseño Editorial", "Fotografía"],
    images: ['https://picsum.photos/seed/port5-1/1000/1200']
  },
  { 
    id: 6, 
    imageUrl: 'https://picsum.photos/seed/port6/800/800', 
    category: 'Digital', 
    title: 'Refugio Digital',
    description: "Sitio web para un retiro de yoga y bienestar. La web fue concebida como una extensión de la experiencia del retiro: un espacio digital sereno, fácil de navegar y con un diseño que invita a la desconexión y la calma.",
    services: ["Diseño Web", "Branding Digital"],
    images: ['https://picsum.photos/seed/port6-1/1000/1200', 'https://picsum.photos/seed/port6-2/1000/1200']
  },
];

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  const categories = useMemo(() => ['All', ...new Set(portfolioItems.map(item => item.category))], []);
  
  const filteredItems = useMemo(() => 
    activeFilter === 'All' 
      ? portfolioItems 
      : portfolioItems.filter(item => item.category === activeFilter),
    [activeFilter]
  );

  const handleItemClick = (item: PortfolioItem) => {
    const indexInFiltered = filteredItems.findIndex(i => i.id === item.id);
    setSelectedItemIndex(indexInFiltered);
  };
  
  const handleCloseModal = () => setSelectedItemIndex(null);

  const handleNext = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((prevIndex) => (prevIndex! + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((prevIndex) => (prevIndex! - 1 + filteredItems.length) % filteredItems.length);
  };

  const selectedItem = selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null;

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-warm-neutral/10">
      <div className="container mx-auto px-6">
        <SectionTitle>Portfolio & Moodboard</SectionTitle>
        <SectionSubtitle>
          Una mezcla de estética artesanal y digital, donde cada proyecto es un testimonio de la belleza en calma y la elegancia silenciosa.
        </SectionSubtitle>

        <div className="flex justify-center items-center gap-4 md:gap-8 mb-12 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`font-sans text-sm uppercase tracking-widest transition-colors duration-300 pb-1 ${
                activeFilter === category 
                ? 'text-warm-black border-b-2 border-soft-gold' 
                : 'text-warm-black/50 hover:text-warm-black'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="group relative overflow-hidden cursor-pointer animate-fade-in-up" 
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => handleItemClick(item)}
            >
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-warm-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="text-ivory/80 text-sm">{item.category}</p>
                  <h3 className="text-ivory font-serif text-xl">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="#contacto" className="inline-block bg-transparent border border-soft-gold text-soft-gold font-sans uppercase tracking-widest text-sm px-8 py-3 hover:bg-soft-gold hover:text-ivory transition-all duration-300">
            Comenzar un proyecto
          </a>
        </div>
      </div>
      
      <PortfolioModal 
        item={selectedItem} 
        onClose={handleCloseModal}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
};

export default Portfolio;
