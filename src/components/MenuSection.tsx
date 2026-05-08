import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { Flame } from 'lucide-react';

const categories = ['Entradas', 'Principais', 'Sobremesas', 'Drinks'];

type Dish = {
  name: string;
  desc: string;
  price: string;
  image: string;
  tag?: string;
};

const dishes: Record<string, Dish[]> = {
  Entradas: [
    {
      name: 'Carpaccio de Wagyu',
      desc: 'Lâminas finas de wagyu A5, rúcula selvagem, lascas de parmigiano reggiano 36 meses, azeite trufado e flor de sal',
      price: 'R$ 89',
      image: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=500&q=80',
      tag: 'Chef\'s Choice',
    },
    {
      name: 'Ceviche de Robalo',
      desc: 'Robalo fresco marinado em leche de tigre, cebola roxa, coentro, batata doce e milho crocante',
      price: 'R$ 72',
      image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=500&q=80',
    },
    {
      name: 'Burrata com Tomate Heirloom',
      desc: 'Burrata cremosa, tomates heirloom assados, pesto de manjericão fresco e redução de balsâmico',
      price: 'R$ 65',
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500&q=80',
    },
    {
      name: 'Tartare de Atum',
      desc: 'Atum bluefin temperado com gergelim, gengibre, molho ponzu e chips de wonton',
      price: 'R$ 82',
      image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=500&q=80',
    },
  ],
  Principais: [
    {
      name: 'Risoto de Funghi Porcini',
      desc: 'Arroz arbório, mix de cogumelos selvagens, manteiga trufada, parmesão e microgreens',
      price: 'R$ 98',
      image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&q=80',
      tag: 'Favorito',
    },
    {
      name: 'Filé Mignon ao Molho de Vinho',
      desc: 'Filé mignon 300g selado na brasa, redução de vinho tinto, purê de batata trufado e aspargos grelhados',
      price: 'R$ 145',
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=500&q=80',
      tag: 'Chef\'s Choice',
    },
    {
      name: 'Salmão Glazeado com Missô',
      desc: 'Salmão selvagem do Alaska, glaze de missô branco e yuzu, arroz negro e legumes da estação',
      price: 'R$ 118',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80',
    },
    {
      name: 'Cordeiro Assado Lentamente',
      desc: 'Paleta de cordeiro confitada 12h, ratatouille provençal, jus de ervas e batatas hasselback',
      price: 'R$ 158',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
    },
  ],
  Sobremesas: [
    {
      name: 'Petit Gâteau de Chocolate Belga',
      desc: 'Bolo fondant de chocolate 70% cacau, sorvete artesanal de baunilha de Madagascar e calda de frutas vermelhas',
      price: 'R$ 52',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80',
      tag: 'Favorito',
    },
    {
      name: 'Crème Brûlée',
      desc: 'Creme de baunilha tahitiana com crosta de açúcar caramelizada e frutas frescas da estação',
      price: 'R$ 42',
      image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&q=80',
    },
    {
      name: 'Tiramisù Clássico',
      desc: 'Receita tradicional italiana com mascarpone fresco, café espresso e cacau amargo',
      price: 'R$ 46',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80',
    },
    {
      name: 'Cheesecake de Frutas Vermelhas',
      desc: 'Base de biscoito amanteigado, cream cheese Philadelphia e coulis de frutas vermelhas frescas',
      price: 'R$ 48',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80',
    },
  ],
  Drinks: [
    {
      name: 'Old Fashioned Defumado',
      desc: 'Bourbon Woodford Reserve, bitter Angostura, xarope de açúcar demerara e defumação de cerejeira',
      price: 'R$ 58',
      image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=500&q=80',
      tag: 'Signature',
    },
    {
      name: 'Negroni do Chef',
      desc: 'Gin Tanqueray Ten, Campari infusionado com hibisco, vermute rosso artesanal',
      price: 'R$ 52',
      image: 'https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=500&q=80',
    },
    {
      name: 'Espresso Martini',
      desc: 'Vodka Grey Goose, licor de café, espresso fresco e toque de baunilha',
      price: 'R$ 48',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80',
    },
    {
      name: 'Passion Sour',
      desc: 'Pisco, maracujá fresco, clara de ovo, limão siciliano e bitter aromático',
      price: 'R$ 45',
      image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&q=80',
    },
  ],
};

export default function MenuSection() {
  const [active, setActive] = useState('Entradas');
  const { ref, isVisible } = useInView(0.1);

  return (
    <section id="menu" className="relative py-24 md:py-32">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,135,47,0.5) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div ref={ref} className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-gold-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            Nosso Cardápio
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Sabores que
            <span className="italic gold-gradient-text"> Encantam</span>
          </h2>
          <p className="font-accent text-xl italic text-dark-300 max-w-xl mx-auto">
            Uma seleção cuidadosa de pratos que celebram os melhores ingredientes da estação
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex flex-wrap justify-center gap-2 md:gap-4 mb-14 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 rounded-full text-sm uppercase tracking-[0.15em] font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gold-500 text-dark-950 shadow-lg shadow-gold-500/30'
                  : 'text-dark-300 border border-dark-700 hover:border-gold-500/50 hover:text-gold-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dishes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes[active]?.map((dish, i) => (
            <div
              key={dish.name}
              className={`group relative bg-dark-900/50 rounded-2xl overflow-hidden border border-dark-800/50 hover:border-gold-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/5 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

                {/* Tag */}
                {dish.tag && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1 bg-gold-500 text-dark-950 text-[10px] uppercase tracking-wider font-bold rounded-full">
                    <Flame className="w-3 h-3" />
                    {dish.tag}
                  </div>
                )}

                {/* Price */}
                <div className="absolute bottom-3 right-3 px-3 py-1 glass-effect rounded-lg text-gold-400 font-semibold text-sm">
                  {dish.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-accent text-lg font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed line-clamp-3">
                  {dish.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
