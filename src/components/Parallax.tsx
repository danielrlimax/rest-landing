import { useInView } from '../hooks/useInView';

export default function Parallax() {
  const { ref, isVisible } = useInView(0.2);

  return (
    <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1920&q=80"
          alt="Chef preparando um prato"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        <div className="absolute inset-0 bg-dark-950/70" />
      </div>

      <div ref={ref} className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-400 text-xs uppercase tracking-[0.3em] font-medium mb-6 block">
            Filosofia
          </span>
          <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl italic text-white max-w-4xl mx-auto leading-snug mb-6">
            "Cozinhar é a arte de transformar ingredientes simples em
            <span className="gold-gradient-text"> memórias extraordinárias</span>"
          </blockquote>
          <p className="text-dark-300 uppercase tracking-[0.25em] text-sm">
            — Chef Rafael Mendes
          </p>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
    </section>
  );
}
