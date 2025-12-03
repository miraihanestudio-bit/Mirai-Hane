
import React from 'react';

const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    
  return (
    <footer className="bg-ivory py-10">
      <div className="container mx-auto px-6 text-center text-warm-black/60">
        <button onClick={handleScrollToTop} className="mb-6 font-serif text-3xl text-warm-black hover:text-soft-gold transition-colors">
            Mirai Hane
        </button>
        <p className="text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} &nbsp; • &nbsp; Belleza en calma &nbsp; • &nbsp; Diseño que respira
        </p>
      </div>
    </footer>
  );
};

export default Footer;
