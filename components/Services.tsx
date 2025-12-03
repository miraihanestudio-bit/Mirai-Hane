
import React, { useState } from 'react';
import { type Service } from '../types';
import { BrandIcon, EmotionIcon, MerchIcon, EditorialIcon, DigitalIcon, AiIcon, CloseIcon } from './icons/IconComponents';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="font-serif text-3xl md:text-4xl text-warm-black mb-4 text-center">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-center text-warm-black/70 max-w-2xl mx-auto mb-12 font-light tracking-wide">{children}</p>
);

const services: Service[] = [
  { 
    icon: BrandIcon, 
    title: 'Diseño de identidad visual', 
    description: 'Creación de logo y manual de marca para una presencia coherente y memorable.',
    detailsTitle: 'La importancia de la identidad visual en una empresa',
    detailsContent: `La identidad visual es el conjunto de elementos gráficos que representan a una empresa —como el logo, colores, tipografías y estilo general— y es esencial para construir una marca sólida y reconocible. Su importancia radica en que es la primera impresión que reciben los clientes y el elemento que diferencia a una empresa de su competencia. Una identidad visual coherente transmite profesionalidad, valores y personalidad, generando confianza y credibilidad.

Además, permite una comunicación clara y uniforme en todos los puntos de contacto: redes sociales, web, productos, publicidad, empaques y más. Esto mejora el reconocimiento de marca y facilita que los clientes recuerden la empresa. En resumen, una buena identidad visual no solo embellece, sino que impulsa el posicionamiento, fortalece la marca y mejora la conexión emocional con el público.`
  },
  { 
    icon: EmotionIcon, 
    title: 'Branding emocional', 
    description: 'Desarrollo de una experiencia de marca que conecta y resuena a un nivel más profundo.',
    detailsContent: `El branding emocional es una estrategia de marca que busca generar una conexión afectiva entre la empresa y el cliente. En lugar de centrarse solo en características del producto o servicios, se enfoca en valores, sentimientos y experiencias que despierten emociones positivas como confianza, alegría, seguridad, inspiración o pertenencia.

Su importancia radica en que las personas no solo compran por necesidad, sino por cómo una marca las hace sentir. Cuando existe un vínculo emocional:

La marca se vuelve más memorable y reconocible.

Aumenta la lealtad del cliente y su tendencia a recomendarla.

Se genera una ventaja competitiva difícil de copiar.

El consumidor percibe mayor valor y está dispuesto a pagar más.

La marca construye una comunidad y una identidad sólida.

En resumen, el branding emocional convierte una empresa en algo más que un negocio: la transforma en una marca con propósito y significado, capaz de conectar profundamente con su audiencia.`
  },
  { 
    icon: MerchIcon, 
    title: 'Merchandising y papelería', 
    description: 'Diseño de materiales corporativos que reflejan la esencia de tu marca con elegancia.',
    detailsContent: `*¿Qué es el merchandising?

El merchandising se refiere a productos personalizados —como camisetas, tazas, gorras, bolsas, libretas o accesorios— diseñados para promocionar una marca, evento o identidad visual. Estos artículos funcionan como herramientas de comunicación física que mantienen la marca presente en la vida diaria del cliente.

¿Para qué sirve en el ámbito profesional?

-Refuerza la presencia y visibilidad de la marca.

-Genera recordación y fidelidad del cliente.

-Se utiliza en eventos, ferias, campañas publicitarias y promociones.

-Fortalece la identidad corporativa en empresas y equipos internos.

-Es un recurso ideal para regalos empresariales, lanzamientos o agradecimientos.

¿Para qué sirve a nivel personal?

-Permite personalizar objetos cotidianos (tazas, ropa, accesorios).

-Ideal para regalos únicos y significativos.

-Útil para celebraciones como cumpleaños, bodas o aniversarios.

-Facilita expresar gustos, hobbies o mensajes personales.

* ¿Qué es la papelería?

La papelería corporativa o personal incluye elementos impresos como tarjetas de presentación, sobres, carpetas, invitaciones, tarjetas de agradecimiento, etiquetas y más. Estas piezas mantienen una identidad visual coherente en comunicaciones formales o personales.

¿Para qué sirve en el ámbito profesional?

-Proyecta profesionalismo y coherencia de marca.

-Facilita la comunicación con clientes y proveedores.

-Mejora la presentación de documentos y materiales de trabajo.

-Aporta credibilidad en reuniones, eventos y entregas.

-Es parte esencial de la identidad visual corporativa.

¿Para qué sirve a nivel personal?

-Para invitaciones personalizadas (bodas, bautizos, eventos).

-Para tarjetas de agradecimiento, notas y anuncios importantes.

-Aporta estilo y detalle en celebraciones.

-Permite expresar personalidad y creatividad en papel.`
  },
  { 
    icon: EditorialIcon, 
    title: 'Diseño editorial', 
    description: 'Maquetación de portadas, posters y publicaciones con una estética poética y funcional.',
    detailsContent: `El diseño editorial es la disciplina encargada de organizar y presentar contenidos en publicaciones impresas o digitales, como revistas, libros, catálogos, dossiers, portafolios o folletos. Su objetivo es lograr una lectura fluida, atractiva y coherente combinando texto, imágenes y estructura visual.

*Importancia del diseño editorial
El diseño editorial es fundamental porque:

-Mejora la comprensión del contenido y facilita la lectura.

-Da una imagen profesional y cuidada a cualquier publicación.

-Organiza la información de forma clara, estética y coherente.

-Transmite la identidad visual y el estilo de la marca o del autor.

-Ayuda a captar la atención y mantener el interés del lector.

En pocas palabras, convierte la información en una experiencia visual agradable y efectiva.

*¿Para qué sirve en el ámbito profesional?

-Crear catálogos, revistas, informes, memorias anuales, dossiers, presentaciones y material corporativo.

-Fortalecer la identidad de marca en publicaciones empresariales.

-Comunicar datos de forma clara, ordenada y persuasiva.

-Presentar proyectos, productos o servicios con alta calidad visual.

-Mejorar la percepción profesional y diferenciación en el mercado.

*¿Para qué sirve a nivel personal?

-Diseñar álbumes, fotolibros, diarios, libros personales o proyectos creativos.

-Presentar trabajos académicos (tesis, cuadernos, investigaciones) de manera más estética y ordenada.

-Crear publicaciones para hobbies: recetas, ilustraciones, poesía, historias.

-Conservar recuerdos o información importante con una presentación cuidada y sentimental.`
  },
  { 
    icon: DigitalIcon, 
    title: 'Diseño digital', 
    description: 'Creación de activos visuales para redes sociales y webs que capturan y comunican.',
    detailsContent: `El diseño digital abarca todo lo que vemos en pantallas: redes sociales, páginas web, anuncios, presentaciones, contenido visual y piezas interactivas. Su importancia radica en que es la manera en que una marca, negocio o persona se comunica visualmente en el entorno digital, donde la primera impresión es decisiva.

Importancia del diseño digital
Un buen diseño digital:

-Transmite profesionalismo y credibilidad.

-Facilita la comprensión del mensaje y mejora la experiencia del usuario.

-Aumenta el impacto visual, la recordación y el engagement.

-Refuerza la identidad de marca, manteniendo coherencia en todos los canales.

-Diferencia a una marca o persona dentro de un entorno altamente competitivo.

En resumen, ayuda a que las ideas se comuniquen de forma clara, atractiva y eficaz.

*¿Para qué sirve en el ámbito profesional?

-Crear contenido de marca coherente para redes, web y publicidad.

-Mejorar la presencia digital de empresas, emprendimientos o profesionales.

-Generar confianza en clientes y aumentar las conversiones.

-Presentar productos y servicios de manera más atractiva.

-Facilitar la navegación y mejorar la experiencia del usuario en plataformas digitales.

-Aumentar la visibilidad y el posicionamiento online.

*¿Para qué sirve a nivel personal?

-Diseñar perfiles más cuidados en redes sociales.

-Crear contenido visual para proyectos personales, hobbies o portafolios.

-Presentar trabajos académicos o creativos de forma más estética.

-Comunicar ideas de forma clara para blogs, portfolios, currículums digitales o invitaciones online.

-Desarrollar habilidades creativas y expresión personal a través del diseño.`
  },
  { 
    icon: AiIcon, 
    title: 'Bocetos con IA', 
    description: 'Uso de IA para generar conceptos iniciales, curados y pulidos manualmente a la perfección.',
    detailsContent: `Mirai Hane utiliza la inteligencia artificial para optimizar y potenciar todo el proceso creativo y de atención al cliente. La IA permite transformar ideas en propuestas visuales de manera más rápida, intuitiva y personalizada, ayudando a que cada cliente exprese mejor lo que quiere y reciba opciones adaptadas a su estilo y necesidades.

*¿Para qué la necesita Mirai Hane?

-Para interpretar las ideas del cliente y convertirlas en propuestas claras de diseño.

-Para agilizar la comunicación, resolviendo dudas y guiando a los usuarios en estilos, formatos y opciones creativas.

-Para automatizar tareas repetitivas, como formularios, organización de solicitudes o envío de correos.

-Para ofrecer inspiración o referencias visuales según el tipo de proyecto.

-Para mejorar la experiencia del cliente, haciéndola más fluida, rápida y personalizada.

*Beneficios para el proyecto Mirai Hane

-Mayor productividad: menos tiempo en tareas administrativas y más tiempo en creatividad real.

-Mejor experiencia de usuario: los clientes entienden mejor las opciones y se sienten acompañados desde el primer momento.

-Personalización inmediata: cada cliente obtiene recomendaciones y estilos adaptados a su idea.

-Mayor precisión en los pedidos, gracias a la recopilación ordenada de información.

-Crecimiento escalable: la IA permite atender más solicitudes sin perder calidad ni tiempo.

-Imagen moderna e innovadora, alineada con la visión creativa de la marca.`
  },
];

const ServiceCard: React.FC<{ service: Service, index: number, onClick: (service: Service) => void }> = ({ service, index, onClick }) => (
  <div 
    onClick={() => onClick(service)}
    className={`p-8 border border-warm-neutral/30 group hover:bg-white/50 transition-all duration-300 animate-fade-in-up cursor-pointer relative`} 
    style={{ animationDelay: `${index * 150}ms`}}
  >
    <service.icon className="w-8 h-8 text-soft-gold mb-4 transition-transform duration-300 group-hover:-translate-y-1" />
    <h3 className="font-serif text-xl text-warm-black mb-2">{service.title}</h3>
    <p className="text-warm-black/70 font-light leading-relaxed">{service.description}</p>
    {service.detailsContent && (
      <div className="mt-4 text-xs uppercase tracking-widest text-soft-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Leer más &rarr;
      </div>
    )}
  </div>
);

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleServiceClick = (service: Service) => {
    if (service.detailsContent) {
      setSelectedService(service);
    }
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  return (
    <section id="servicios" className="py-20 md:py-32 bg-warm-neutral/10">
      <div className="container mx-auto px-6">
        <SectionTitle>Servicios</SectionTitle>
        <SectionSubtitle>
          Belleza en calma. Diseño para quienes valoran la belleza sencilla y la elegancia silenciosa.
        </SectionSubtitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-warm-neutral/30">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              service={service} 
              index={index} 
              onClick={handleServiceClick}
            />
          ))}
        </div>
      </div>

      {/* Service Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div 
            className="fixed inset-0 bg-ivory/90 backdrop-blur-sm transition-opacity duration-300 ease-out animate-fade-in"
            onClick={closeModal}
          ></div>
          
          <div className="relative z-10 w-full max-w-2xl bg-ivory shadow-2xl p-8 md:p-12 animate-fade-in-up border border-warm-neutral/20" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/handmade-paper.png')` }}>
            <button 
              onClick={closeModal} 
              className="absolute top-4 right-4 text-warm-black/60 hover:text-warm-black transition-colors" 
              aria-label="Cerrar"
            >
              <CloseIcon className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <selectedService.icon className="w-12 h-12 text-soft-gold mx-auto mb-4" />
              <h3 className="font-serif text-2xl md:text-3xl text-warm-black mb-2">
                {selectedService.detailsTitle || selectedService.title}
              </h3>
            </div>
            
            <div className="text-warm-black/80 font-light leading-relaxed whitespace-pre-line space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {selectedService.detailsContent}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
