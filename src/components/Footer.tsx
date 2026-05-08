import { Link } from 'react-router-dom';
import { UtensilsCrossed, ArrowUp, MapPin, Phone, Mail } from 'lucide-react';

const WHATSAPP_NUMBER = '5515998850796';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de fazer uma reserva no Essência Restaurante. Poderia me ajudar?')}`;

const navLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Nossa História', href: '#about' },
  { label: 'Cardápio', href: '#menu' },
  { label: 'Galeria', href: '#gallery' },
  { label: 'Depoimentos', href: '#testimonials' },
  { label: 'Contato', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Top CTA strip */}
        <div className="relative mb-20 p-8 md:p-12 rounded-2xl border border-dark-800/50 bg-dark-900/40 backdrop-blur-sm overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gold-500/5 rounded-full blur-3xl" />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-white mb-2">
                Pronto para uma experiência única?
              </h3>
              <p className="text-dark-400 text-sm">
                Reserve sua mesa agora mesmo pelo WhatsApp e garanta uma noite especial.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-8 py-3.5 bg-gold-500 text-dark-950 font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25 hover:scale-105"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Reservar Mesa
            </a>
          </div>
        </div>

        {/* Main grid — 3 columns */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          {/* Brand */}
          <div>
            <a href="#hero" className="inline-flex items-center gap-2 mb-5">
              <UtensilsCrossed className="w-7 h-7 text-gold-400" />
              <span className="font-display text-2xl gold-gradient-text">Essência</span>
            </a>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Gastronomia de autor no coração dos Jardins.
              Cada prato é uma viagem, cada detalhe é pensado para
              tornar sua experiência inesquecível.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-dark-700 flex items-center justify-center text-dark-400 hover:border-gold-500 hover:text-gold-400 hover:bg-gold-500/10 transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-dark-700 flex items-center justify-center text-dark-400 hover:border-gold-500 hover:text-gold-400 hover:bg-gold-500/10 transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-dark-700 flex items-center justify-center text-dark-400 hover:border-gold-500 hover:text-gold-400 hover:bg-gold-500/10 transition-all duration-300"
                aria-label="X / Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-lg text-white mb-5">Navegação</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-dark-400 text-sm hover:text-gold-400 transition-all duration-300 group"
                  >
                    <span className="w-0 h-px bg-gold-400 group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + Contact */}
          <div>
            <h4 className="font-display text-lg text-white mb-5">Horários</h4>
            <ul className="space-y-2.5 mb-8">
              {[
                { day: 'Terça — Quinta', time: '19h — 23h' },
                { day: 'Sexta — Sábado', time: '19h — 00h' },
                { day: 'Domingo', time: '12h — 16h' },
                { day: 'Segunda', time: 'Fechado' },
              ].map((item) => (
                <li key={item.day} className="flex justify-between text-sm">
                  <span className="text-dark-400">{item.day}</span>
                  <span className={item.time === 'Fechado' ? 'text-dark-600' : 'text-dark-200'}>
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-dark-400 text-sm">Rua Oscar Freire, 432 — Jardins, SP</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-dark-400 text-sm">(15) 99885-0796</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-dark-400 text-sm">reservas@essencia.com.br</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-dark-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Essência Restaurante & Bar. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacidade" className="text-dark-500 hover:text-gold-400 text-xs transition-colors duration-300">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="text-dark-500 hover:text-gold-400 text-xs transition-colors duration-300">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <a
        href="#hero"
        className="fixed bottom-6 right-6 w-12 h-12 bg-gold-500 text-dark-950 rounded-full flex items-center justify-center shadow-lg shadow-gold-500/30 hover:bg-gold-400 hover:scale-110 transition-all duration-300 z-40"
        aria-label="Voltar ao topo"
      >
        <ArrowUp className="w-5 h-5" />
      </a>
    </footer>
  );
}
