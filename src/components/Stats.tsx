import { useInView } from '../hooks/useInView';

const stats = [
  { number: '15+', label: 'Anos de Experiência' },
  { number: '50k+', label: 'Clientes Satisfeitos' },
  { number: '300+', label: 'Rótulos de Vinhos' },
  { number: '1', label: 'Estrela Michelin' },
];

export default function Stats() {
  const { ref, isVisible } = useInView(0.3);

  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-gold-600/10 via-gold-500/5 to-gold-600/10" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <span className="block font-display text-4xl md:text-5xl lg:text-6xl gold-gradient-text mb-2">
                {s.number}
              </span>
              <span className="text-dark-300 text-xs uppercase tracking-[0.2em]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
