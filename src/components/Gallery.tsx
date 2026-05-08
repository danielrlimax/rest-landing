import { useInView } from '../hooks/useInView';

const images = [
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80', alt: 'Interior elegante', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', alt: 'Prato gourmet', span: '' },
  { src: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80', alt: 'Sobremesa artesanal', span: '' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80', alt: 'Ambiente do restaurante', span: 'md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&q=80', alt: 'Drink signature', span: '' },
  { src: 'https://images.unsplash.com/photo-1515669097368-22e68427d265?w=600&q=80', alt: 'Chef trabalhando', span: '' },
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', alt: 'Carne grelhada', span: '' },
];

export default function Gallery() {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-gold-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            Galeria
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Momentos de
            <span className="italic gold-gradient-text"> Inspiração</span>
          </h2>
          <p className="font-accent text-xl italic text-dark-300 max-w-xl mx-auto">
            Um olhar sobre os detalhes que fazem do Essência um lugar especial
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${img.span} transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  img.span.includes('row-span-2') ? 'min-h-[300px] md:min-h-[500px]' : 'min-h-[200px] md:min-h-[240px]'
                }`}
              />
              <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-white font-accent text-lg">{img.alt}</span>
              </div>
              <div className="absolute inset-0 border border-gold-500/0 group-hover:border-gold-500/30 rounded-xl transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
