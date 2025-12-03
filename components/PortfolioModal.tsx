import React, { useEffect, useState } from 'react';
import { type PortfolioItem } from '../types';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from './icons/IconComponents';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({ item, onClose, onNext, onPrev }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // Reset image index when a new item is selected
    setCurrentImageIndex(0);
  }, [item]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onNext, onPrev]);

  if (!item) return null;

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % item.images.length);
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  }

  const hasMultipleImages = item.images.length > 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-ivory/90 backdrop-blur-sm transition-opacity duration-300 ease-out animate-fade-in"
        onClick={onClose}
      ></div>

      {/* Main Modal Content */}
      <div className="relative z-10 w-full max-w-5xl h-full max-h-[90vh] bg-ivory shadow-2xl flex flex-col md:flex-row transition-transform duration-300 ease-out animate-fade-in-up" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/handmade-paper.png')` }}>
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-warm-black/60 hover:text-warm-black transition-colors z-30" aria-label="Cerrar">
          <CloseIcon className="w-7 h-7" />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 lg:w-3/5 h-1/2 md:h-full bg-warm-neutral/20 relative overflow-hidden">
          <img 
            src={item.images[currentImageIndex]} 
            alt={`Vista del proyecto ${item.title}`} 
            className="w-full h-full object-cover transition-opacity duration-300"
            key={item.images[currentImageIndex]} // Force re-render on image change for transition
          />
          {hasMultipleImages && (
            <>
              <button onClick={handlePrevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-ivory/50 hover:bg-ivory text-warm-black p-2 rounded-full transition-all" aria-label="Imagen anterior">
                <ChevronLeftIcon className="w-6 h-6" />
              </button>
              <button onClick={handleNextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-ivory/50 hover:bg-ivory text-warm-black p-2 rounded-full transition-all" aria-label="Siguiente imagen">
                <ChevronRightIcon className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 lg:w-2/5 p-8 md:p-12 overflow-y-auto">
          <p className="text-soft-gold uppercase tracking-widest text-sm mb-2">{item.category}</p>
          <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-6">{item.title}</h2>
          <div className="text-warm-black/80 font-light leading-relaxed space-y-4 mb-8">
            <p>{item.description}</p>
          </div>
          <div>
            <h3 className="font-sans font-medium tracking-wider text-warm-black mb-3">Servicios prestados</h3>
            <ul className="flex flex-wrap gap-2">
              {item.services.map(service => (
                <li key={service} className="text-xs font-light text-warm-black/70 border border-warm-neutral/50 px-3 py-1">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      {/* Prev/Next Project Navigation */}
       <button onClick={onPrev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-ivory/50 hover:bg-ivory text-warm-black p-3 rounded-full transition-all hidden lg:block" aria-label="Proyecto anterior">
          <ChevronLeftIcon className="w-7 h-7" />
        </button>
        <button onClick={onNext} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-ivory/50 hover:bg-ivory text-warm-black p-3 rounded-full transition-all hidden lg:block" aria-label="Siguiente proyecto">
          <ChevronRightIcon className="w-7 h-7" />
        </button>
    </div>
  );
};

export default PortfolioModal;
