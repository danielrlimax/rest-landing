import { useInView } from '../hooks/useInView';
import { MapPin, Phone, Clock, Mail, MessageCircle, UtensilsCrossed, BookOpen, PartyPopper, HelpCircle, Smartphone } from 'lucide-react';

const WHATSAPP_NUMBER = '5515998850796';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Gostaria de fazer uma reserva no Essência Restaurante. Poderia me ajudar?'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const quickMessages = [
  {
    icon: UtensilsCrossed,
    label: 'Reservar Mesa',
    msg: 'Olá! Gostaria de fazer uma reserva no Essência Restaurante.',
  },
  {
    icon: BookOpen,
    label: 'Ver Cardápio',
    msg: 'Olá! Gostaria de receber o cardápio completo do Essência.',
  },
  {
    icon: PartyPopper,
    label: 'Evento Privado',
    msg: 'Olá! Tenho interesse em realizar um evento privado no Essência. Poderia me passar mais informações?',
  },
  {
    icon: HelpCircle,
    label: 'Dúvidas',
    msg: 'Olá! Tenho algumas dúvidas sobre o Essência Restaurante.',
  },
];

export default function Contact() {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-green-500/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-gold-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            Fale Conosco
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Reserve pelo
            <span className="italic gold-gradient-text"> WhatsApp</span>
          </h2>
          <p className="font-accent text-xl italic text-dark-300 max-w-xl mx-auto">
            Atendimento rápido e personalizado direto no seu WhatsApp
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Info side */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <h3 className="font-display text-2xl text-white mb-8">Informações</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">Endereço</h4>
                  <p className="text-dark-400 text-sm leading-relaxed">
                    Rua Oscar Freire, 432<br />
                    Jardins — São Paulo, SP<br />
                    CEP 01426-000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">Telefone / WhatsApp</h4>
                  <p className="text-dark-400 text-sm">(15) 99885-0796</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">E-mail</h4>
                  <p className="text-dark-400 text-sm">reservas@essencia.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Clock className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">Horário de Funcionamento</h4>
                  <p className="text-dark-400 text-sm">Terça a Quinta: 19h — 23h</p>
                  <p className="text-dark-400 text-sm">Sexta e Sábado: 19h — 00h</p>
                  <p className="text-dark-400 text-sm">Domingo: 12h — 16h (Brunch)</p>
                  <p className="text-dark-500 text-xs mt-1">Segunda: Fechado</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-8 rounded-xl overflow-hidden border border-dark-800/50 h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0976876459674!2d-46.672437084379484!3d-23.56312498468294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b9f0a3ef30492c!2sR.%20Oscar%20Freire%20-%20Jardins%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1690000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.8)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa"
              />
            </div>
          </div>

          {/* WhatsApp CTA side */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative p-8 md:p-12 rounded-2xl border border-dark-800/50 bg-dark-900/30 backdrop-blur-sm text-center">
              {/* Glow */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-green-500/8 rounded-full blur-3xl pointer-events-none" />

              {/* WhatsApp Icon */}
              <div className="relative mx-auto mb-8 w-28 h-28 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-2xl shadow-green-500/30 animate-float">
                <svg className="w-14 h-14 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>

              <h3 className="font-display text-3xl md:text-4xl text-white mb-4 relative">
                Fale com a gente!
              </h3>

              <p className="text-dark-300 leading-relaxed mb-4 max-w-md mx-auto relative">
                Faça sua reserva, tire dúvidas sobre o cardápio ou solicite informações para eventos. Respondemos rapidamente!
              </p>

              <p className="text-dark-400 text-sm mb-8 relative flex items-center justify-center gap-2">
                <Smartphone className="w-4 h-4 text-gold-400" />
                Atendimento de <span className="text-gold-400 font-medium">Terça a Domingo</span>
              </p>

              {/* Main CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold text-base uppercase tracking-[0.15em] rounded-full hover:from-green-500 hover:to-green-400 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105 group"
              >
                <MessageCircle className="w-5 h-5 group-hover:animate-bounce" />
                Chamar no WhatsApp
              </a>

              <p className="text-dark-500 text-xs mt-6 relative">(15) 99885-0796</p>

              {/* Quick-message options */}
              <div className="mt-10 pt-8 border-t border-dark-800/50 relative">
                <p className="text-dark-400 text-xs uppercase tracking-[0.2em] mb-5">Mensagens rápidas</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {quickMessages.map((item) => (
                    <a
                      key={item.label}
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(item.msg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-dark-700 text-dark-300 text-sm hover:border-green-500/50 hover:text-green-400 hover:bg-green-500/5 transition-all duration-300"
                    >
                      <item.icon className="w-3.5 h-3.5" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button (always visible) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/40 hover:bg-green-400 hover:scale-110 transition-all duration-300 z-40 group"
        aria-label="WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      </a>
    </section>
  );
}
