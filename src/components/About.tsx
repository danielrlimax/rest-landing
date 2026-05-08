import { useInView } from '../hooks/useInView';
import { Award, Leaf, Clock, Heart } from 'lucide-react';

const features = [
  { icon: Award, title: 'Premiado', desc: 'Estrela Michelin desde 2019' },
  { icon: Leaf, title: 'Orgânico', desc: 'Ingredientes de produtores locais' },
  { icon: Clock, title: 'Tradição', desc: 'Mais de 15 anos de história' },
  { icon: Heart, title: 'Paixão', desc: 'Feito com amor e dedicação' },
];

export default function About() {
  const { ref, isVisible } = useInView(0.15);

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image side */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                <img
                  src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80"
                  alt="Prato gourmet"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/40 to-transparent" />
              </div>

              {/* Floating accent image */}
              <div className="absolute -bottom-8 -right-8 md:-right-12 w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border-4 border-dark-950">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80"
                  alt="Chef preparando prato"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative border */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border border-gold-500/20" />
            </div>

            {/* Years badge */}
            <div className="absolute top-6 right-6 md:-top-6 md:left-6 glass-effect rounded-xl px-5 py-4 text-center">
              <span className="block font-display text-3xl gold-gradient-text">15+</span>
              <span className="text-xs uppercase tracking-widest text-dark-300">Anos</span>
            </div>
          </div>

          {/* Text side */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <span className="inline-block text-gold-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
              Nossa História
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              A Arte de
              <span className="block italic gold-gradient-text">Bem Receber</span>
            </h2>

            <div className="w-16 h-[2px] bg-gradient-to-r from-gold-500 to-gold-300 mb-8" />

            <p className="font-accent text-xl md:text-2xl italic text-dark-200 leading-relaxed mb-6">
              Fundado em 2009 pelo Chef Rafael Mendes, o Essência nasceu do sonho de criar
              um espaço onde a gastronomia brasileira encontra técnicas contemporâneas da
              cozinha internacional.
            </p>
            <p className="text-dark-400 leading-relaxed mb-10">
              Cada ingrediente é cuidadosamente selecionado de produtores locais. Nossa carta
              de vinhos conta com mais de 300 rótulos de todo o mundo, harmonizados para
              complementar cada experiência à mesa. Aqui, cada refeição é uma celebração
              dos sentidos.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className={`flex items-start gap-3 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: `${0.4 + i * 0.1}s` }}
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{f.title}</h4>
                    <p className="text-dark-400 text-xs mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
