import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X, Shield, Settings, Check } from 'lucide-react';

type ConsentLevel = 'all' | 'essential' | null;

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = (level: ConsentLevel) => {
    if (!level) return;
    setClosing(true);
    localStorage.setItem('cookie-consent', level);
    setTimeout(() => setVisible(false), 500);
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-dark-950/60 backdrop-blur-sm z-[60] transition-opacity duration-500 ${
          closing ? 'opacity-0' : 'opacity-100'
        }`}
        onClick={() => handleAccept('essential')}
      />

      {/* Banner */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[70] transition-all duration-500 ${
          closing
            ? 'translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 pb-5">
          <div className="relative bg-dark-900 border border-dark-700/80 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
            {/* Gold accent top line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

            <div className="p-6 md:p-8">
              {/* Header row */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center">
                    <Cookie className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-white">
                      Utilizamos Cookies
                    </h3>
                    <p className="text-dark-400 text-xs mt-0.5">Para melhorar sua experiência</p>
                  </div>
                </div>
                <button
                  onClick={() => handleAccept('essential')}
                  className="shrink-0 text-dark-500 hover:text-dark-300 transition-colors duration-200 p-1"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Description */}
              <p className="text-dark-300 text-sm leading-relaxed mb-1">
                Nós usamos cookies e tecnologias semelhantes para personalizar conteúdo, analisar o tráfego do site e melhorar sua experiência de navegação. Ao clicar em "Aceitar todos", você concorda com o uso de todos os cookies.
              </p>
              <p className="text-dark-500 text-xs mb-5">
                Saiba mais em nossa{' '}
                <Link to="/privacidade" className="text-gold-400 hover:text-gold-300 underline underline-offset-2 transition-colors duration-200">
                  Política de Privacidade
                </Link>.
              </p>

              {/* Expandable details */}
              {showDetails && (
                <div className="mb-6 space-y-3 animate-fade-in-up">
                  {[
                    {
                      icon: Shield,
                      title: 'Cookies Essenciais',
                      desc: 'Necessários para o funcionamento básico do site. Não podem ser desativados.',
                      always: true,
                    },
                    {
                      icon: Settings,
                      title: 'Cookies de Desempenho',
                      desc: 'Coletam informações anônimas sobre como os visitantes usam o site para melhorias.',
                      always: false,
                    },
                    {
                      icon: Cookie,
                      title: 'Cookies de Marketing',
                      desc: 'Utilizados para exibir conteúdo e ofertas relevantes com base nos seus interesses.',
                      always: false,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-3 rounded-xl bg-dark-950/50 border border-dark-800/50"
                    >
                      <div className="shrink-0 w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center mt-0.5">
                        <item.icon className="w-4 h-4 text-gold-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-white text-sm font-medium">{item.title}</h4>
                          {item.always ? (
                            <span className="text-[10px] uppercase tracking-wider text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                              Sempre ativo
                            </span>
                          ) : (
                            <div className="w-9 h-5 rounded-full bg-gold-500/30 flex items-center justify-end px-0.5 cursor-default">
                              <div className="w-4 h-4 rounded-full bg-gold-400" />
                            </div>
                          )}
                        </div>
                        <p className="text-dark-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={() => handleAccept('all')}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3 bg-gold-500 text-dark-950 font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25 group"
                >
                  <Check className="w-4 h-4" />
                  Aceitar Todos
                </button>

                <button
                  onClick={() => handleAccept('essential')}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3 border border-dark-600 text-dark-200 font-medium text-sm uppercase tracking-wider rounded-xl hover:border-dark-400 hover:text-white transition-all duration-300"
                >
                  Apenas Essenciais
                </button>

                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 text-dark-400 hover:text-gold-400 text-sm transition-colors duration-300"
                >
                  <Settings className="w-4 h-4" />
                  {showDetails ? 'Ocultar Detalhes' : 'Personalizar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
