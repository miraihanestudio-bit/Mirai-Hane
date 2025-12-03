
import React from 'react';
import { InstagramIcon, EnvelopeIcon } from './icons/IconComponents';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-4 text-center">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-center text-warm-black/70 max-w-2xl mx-auto mb-12 font-light tracking-wide">{children}</p>
);

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-20 md:py-32 bg-warm-neutral/10">
      <div className="container mx-auto px-6">
        <SectionTitle>Comenzar proyecto</SectionTitle>
        <SectionSubtitle>
          Si valoras la belleza sencilla y buscas una identidad visual con alma, me encantaría escucharte. Agendemos una llamada exploratoria sin compromiso.
        </SectionSubtitle>
        <div className="max-w-xl mx-auto">
          <form 
            target="_blank" 
            action="https://formsubmit.co/miraihanestudio@gmail.com" 
            method="POST" 
            className="space-y-6 animate-fade-in-up"
          >
            {/* Campos del formulario */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Nombre completo" 
                  required
                  className="w-full bg-transparent border-b border-warm-neutral/50 focus:border-soft-gold p-3 outline-none transition-colors duration-300 font-light" 
                />
              </div>
              <div>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email" 
                  required
                  className="w-full bg-transparent border-b border-warm-neutral/50 focus:border-soft-gold p-3 outline-none transition-colors duration-300 font-light" 
                />
              </div>
            </div>
            <div>
              <textarea 
                name="message"
                placeholder="Cuéntame sobre tu proyecto..." 
                rows={4} 
                required
                className="w-full bg-transparent border-b border-warm-neutral/50 focus:border-soft-gold p-3 outline-none transition-colors duration-300 font-light"
              ></textarea>
            </div>
            <div className="text-center pt-4">
              <button 
                type="submit" 
                className="bg-soft-gold text-ivory font-sans uppercase tracking-widest text-sm px-10 py-4 hover:bg-warm-black transition-all duration-300"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
          
          <div className="mt-16 flex items-center justify-center gap-8 animate-fade-in-up animation-delay-200">
            <a href="mailto:miraihanestudio@gmail.com?subject=Consulta%20desde%20la%20web" className="text-warm-black hover:text-soft-gold transition-colors duration-300" title="miraihanestudio@gmail.com">
              <EnvelopeIcon className="w-8 h-8"/>
            </a>

            <div className="w-px h-8 bg-warm-black/20"></div>

            <a href="#" target="_blank" rel="noopener noreferrer" className="text-warm-black hover:text-soft-gold transition-colors duration-300" title="Sígueme en Instagram">
              <InstagramIcon className="w-8 h-8"/>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
