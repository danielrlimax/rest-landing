import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, ArrowLeft, Shield, Eye, Database, Lock, UserCheck, Bell, Scale, Mail } from 'lucide-react';

const sections = [
  {
    icon: Eye,
    title: '1. Informações que Coletamos',
    content: [
      'Ao utilizar nosso site e serviços, podemos coletar as seguintes informações pessoais:',
      '<strong>Dados de Identificação:</strong> Nome completo, endereço de e-mail, número de telefone e demais dados fornecidos voluntariamente ao entrar em contato conosco pelo WhatsApp ou outros canais.',
      '<strong>Dados de Navegação:</strong> Endereço IP, tipo de navegador, páginas visitadas, tempo de permanência, data e hora de acesso e cookies.',
      '<strong>Dados de Reserva:</strong> Informações relacionadas a reservas de mesa, preferências alimentares, datas e horários solicitados.',
    ],
  },
  {
    icon: Database,
    title: '2. Como Utilizamos seus Dados',
    content: [
      'Utilizamos as informações coletadas para as seguintes finalidades:',
      '• Processar e confirmar reservas de mesa;',
      '• Responder a dúvidas, solicitações e reclamações;',
      '• Enviar comunicações sobre novidades, promoções e eventos (mediante consentimento prévio);',
      '• Melhorar a experiência de navegação no site e personalizar conteúdos;',
      '• Cumprir obrigações legais e regulatórias;',
      '• Garantir a segurança e prevenir fraudes.',
    ],
  },
  {
    icon: Lock,
    title: '3. Compartilhamento de Dados',
    content: [
      'Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins comerciais. Podemos compartilhar dados apenas nas seguintes situações:',
      '• Com prestadores de serviços essenciais ao funcionamento do site (hospedagem, análise de dados);',
      '• Por determinação legal, judicial ou de autoridade competente;',
      '• Para proteger nossos direitos, propriedade ou segurança.',
      'Todos os prestadores de serviços terceiros estão sujeitos a obrigações de confidencialidade.',
    ],
  },
  {
    icon: Shield,
    title: '4. Segurança dos Dados',
    content: [
      'Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição, incluindo:',
      '• Criptografia de dados em trânsito (SSL/TLS);',
      '• Acesso restrito a informações pessoais por colaboradores autorizados;',
      '• Monitoramento contínuo de segurança.',
      'Apesar de nossos esforços, nenhum método de transmissão pela internet é 100% seguro. Caso tome conhecimento de qualquer vulnerabilidade, entre em contato conosco.',
    ],
  },
  {
    icon: UserCheck,
    title: '5. Seus Direitos',
    content: [
      'Em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), você tem os seguintes direitos:',
      '• Confirmar a existência de tratamento de seus dados;',
      '• Acessar, corrigir ou atualizar dados incompletos, inexatos ou desatualizados;',
      '• Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários;',
      '• Revogar consentimento previamente concedido;',
      '• Solicitar a portabilidade dos dados;',
      '• Obter informações sobre entidades públicas e privadas com as quais compartilhamos dados.',
      'Para exercer seus direitos, entre em contato pelo e-mail: privacidade@essencia.com.br.',
    ],
  },
  {
    icon: Bell,
    title: '6. Cookies',
    content: [
      'Nosso site utiliza cookies para melhorar sua experiência de navegação. Os cookies são pequenos arquivos armazenados no seu dispositivo que nos permitem:',
      '• Lembrar suas preferências de navegação;',
      '• Analisar o tráfego e desempenho do site;',
      '• Fornecer conteúdo relevante e personalizado.',
      'Você pode configurar seu navegador para recusar cookies ou alertá-lo quando eles forem enviados. No entanto, algumas funcionalidades do site podem ser afetadas.',
    ],
  },
  {
    icon: Scale,
    title: '7. Retenção de Dados',
    content: [
      'Mantemos suas informações pessoais pelo tempo necessário para cumprir as finalidades para as quais foram coletadas, inclusive para atender requisitos legais, contábeis ou de relatórios.',
      'Dados de reserva são mantidos por até 2 anos após a última interação. Dados de newsletter são mantidos enquanto o consentimento estiver ativo.',
    ],
  },
  {
    icon: Mail,
    title: '8. Contato e Dúvidas',
    content: [
      'Para dúvidas, solicitações ou reclamações relacionadas a esta Política de Privacidade, entre em contato:',
      '<strong>Essência Restaurante & Bar</strong>',
      'E-mail: privacidade@essencia.com.br',
      'Telefone: (15) 99885-0796',
      'Endereço: Rua Oscar Freire, 432 — Jardins, São Paulo/SP — CEP 01426-000',
    ],
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-dark-50">
      {/* Header */}
      <header className="glass-effect border-b border-gold-500/10">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <UtensilsCrossed className="w-6 h-6 text-gold-400 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-display text-xl gold-gradient-text">Essência</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-dark-300 hover:text-gold-400 transition-colors duration-300 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao site
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="relative py-20 md:py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 to-transparent" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold-500/3 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto px-5">
          <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-gold-500/10 flex items-center justify-center">
            <Shield className="w-8 h-8 text-gold-400" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Política de
            <span className="italic gold-gradient-text"> Privacidade</span>
          </h1>
          <p className="font-accent text-xl italic text-dark-300 mb-3">
            Sua privacidade é importante para nós. Saiba como tratamos seus dados.
          </p>
          <p className="text-dark-500 text-xs uppercase tracking-wider">
            Última atualização: Janeiro de 2025
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 pb-24">
        <div className="space-y-10">
          {sections.map((section) => (
            <article
              key={section.title}
              className="p-6 md:p-8 rounded-2xl border border-dark-800/50 bg-dark-900/30 backdrop-blur-sm hover:border-gold-500/20 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-gold-400" />
                </div>
                <h2 className="font-display text-xl md:text-2xl text-white">
                  {section.title}
                </h2>
              </div>
              <div className="space-y-3 pl-0 md:pl-13">
                {section.content.map((p, i) => (
                  <p
                    key={i}
                    className="text-dark-300 text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent mx-auto mb-6" />
          <p className="text-dark-500 text-sm">
            Esta política pode ser atualizada periodicamente. Recomendamos que visite esta página regularmente.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-6 px-8 py-3 bg-gold-500 text-dark-950 font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Início
          </Link>
        </div>
      </div>
    </div>
  );
}
