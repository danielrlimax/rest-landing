import { useInView } from '../hooks/useInView';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Fernanda Costa',
    role: 'Crítica Gastronômica',
    text: 'Uma experiência gastronômica que transcende o paladar. Cada prato é uma obra de arte, e o atendimento é impecável. O Essência é, sem dúvida, um dos melhores restaurantes que já visitei.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Carlos Eduardo Silva',
    role: 'Sommelier',
    text: 'A carta de vinhos é excepcional e a harmonização sugerida pelo sommelier é perfeita. O ambiente refinado e acolhedor faz você se sentir em casa. Voltarei sempre!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Ana Beatriz Lima',
    role: 'Food Blogger',
    text: 'O risoto de funghi porcini é simplesmente divino! A textura cremosa e os sabores profundos me transportaram para a Itália. O petit gâteau é o encerramento perfeito.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useInView(0.15);

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-950/92" />
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute -top-20 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-gold-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            Depoimentos
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            O que Dizem
            <span className="italic gold-gradient-text"> Nossos Clientes</span>
          </h2>
          <p className="font-accent text-xl italic text-dark-300 max-w-xl mx-auto">
            A satisfação de nossos convidados é a nossa maior recompensa
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative p-8 rounded-2xl border border-dark-800/50 bg-dark-900/30 backdrop-blur-sm hover:border-gold-500/30 transition-all duration-700 group hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${0.2 + i * 0.15}s` }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold-500/20 mb-4 group-hover:text-gold-500/40 transition-colors duration-300" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-dark-200 leading-relaxed mb-6 font-light">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold-500/30"
                />
                <div>
                  <h4 className="font-semibold text-white text-sm">{t.name}</h4>
                  <p className="text-gold-400 text-xs">{t.role}</p>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-0 left-8 w-16 h-[2px] bg-gradient-to-r from-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
