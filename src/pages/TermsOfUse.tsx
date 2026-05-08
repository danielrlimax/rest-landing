import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, ArrowLeft, FileText, BookOpen, ShieldCheck, AlertTriangle, Ban, Globe, Gavel, RefreshCw, Mail } from 'lucide-react';

const sections = [
  {
    icon: BookOpen,
    title: '1. Aceitação dos Termos',
    content: [
      'Ao acessar e utilizar o site do Essência Restaurante & Bar ("Site"), você declara que leu, compreendeu e concorda em cumprir estes Termos de Uso, bem como nossa Política de Privacidade.',
      'Caso não concorde com qualquer disposição destes Termos, recomendamos que não utilize o Site.',
      'Estes Termos se aplicam a todos os visitantes, usuários e demais pessoas que acessem ou utilizem o Site.',
    ],
  },
  {
    icon: Globe,
    title: '2. Uso do Site',
    content: [
      'O Site é disponibilizado exclusivamente para fins informativos, de apresentação dos serviços do Essência Restaurante & Bar e para facilitar o contato entre clientes e o estabelecimento.',
      'Você concorda em utilizar o Site de forma ética e legal, comprometendo-se a:',
      '• Não reproduzir, duplicar, copiar, vender ou explorar comercialmente qualquer parte do Site sem autorização prévia;',
      '• Não utilizar mecanismos automatizados para coletar dados do Site;',
      '• Não transmitir vírus, malware ou qualquer código de natureza destrutiva;',
      '• Não realizar atividades que possam prejudicar o funcionamento do Site ou a experiência de outros usuários.',
    ],
  },
  {
    icon: ShieldCheck,
    title: '3. Propriedade Intelectual',
    content: [
      'Todo o conteúdo do Site, incluindo, mas não se limitando a, textos, imagens, logotipos, ícones, fotografias, vídeos, design, layout e software, é de propriedade exclusiva do Essência Restaurante & Bar ou de seus licenciadores, estando protegido pelas leis brasileiras de propriedade intelectual.',
      'A reprodução, distribuição, modificação ou qualquer forma de utilização do conteúdo sem autorização prévia e por escrito é estritamente proibida e poderá resultar em medidas legais cabíveis.',
      'A marca "Essência" e o logotipo são marcas registradas. O uso não autorizado é proibido.',
    ],
  },
  {
    icon: AlertTriangle,
    title: '4. Isenção de Responsabilidade',
    content: [
      'O Essência Restaurante & Bar se esforça para manter as informações do Site atualizadas e precisas, porém não garante que o conteúdo esteja livre de erros, imprecisões ou omissões.',
      'Não nos responsabilizamos por:',
      '• Indisponibilidade temporária do Site por motivos técnicos ou de manutenção;',
      '• Danos diretos ou indiretos resultantes do uso ou da impossibilidade de uso do Site;',
      '• Conteúdo de sites de terceiros acessados por meio de links disponíveis no Site;',
      '• Informações fornecidas por terceiros, incluindo avaliações e depoimentos de clientes.',
      'Os preços, cardápio e horários de funcionamento exibidos no Site são meramente informativos e podem sofrer alterações sem aviso prévio. As informações atualizadas devem ser confirmadas diretamente com o restaurante.',
    ],
  },
  {
    icon: Ban,
    title: '5. Reservas e Cancelamentos',
    content: [
      'As reservas realizadas por meio do WhatsApp ou outros canais de contato estão sujeitas à disponibilidade e confirmação pelo restaurante.',
      'O Essência Restaurante & Bar reserva-se o direito de:',
      '• Cancelar reservas que não sejam confirmadas dentro do prazo solicitado;',
      '• Liberar mesas caso o cliente não compareça em até 15 minutos após o horário reservado, sem aviso prévio;',
      '• Recusar ou cancelar reservas a seu exclusivo critério, em casos de descumprimento de normas internas.',
      'Solicitações de cancelamento devem ser feitas com pelo menos 4 horas de antecedência pelo WhatsApp.',
    ],
  },
  {
    icon: Gavel,
    title: '6. Legislação Aplicável e Foro',
    content: [
      'Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil.',
      'Qualquer litígio ou controvérsia decorrente destes Termos será submetido ao Foro da Comarca de São Paulo, Estado de São Paulo, com exclusão de qualquer outro, por mais privilegiado que seja.',
    ],
  },
  {
    icon: RefreshCw,
    title: '7. Alterações nos Termos',
    content: [
      'O Essência Restaurante & Bar reserva-se o direito de modificar estes Termos de Uso a qualquer momento, sem aviso prévio.',
      'As alterações entram em vigor imediatamente após a publicação no Site. O uso continuado do Site após a publicação de alterações constitui aceitação dos novos Termos.',
      'Recomendamos a consulta periódica desta página para ciência de eventuais atualizações.',
    ],
  },
  {
    icon: Mail,
    title: '8. Contato',
    content: [
      'Em caso de dúvidas ou solicitações relacionadas a estes Termos de Uso, entre em contato:',
      '<strong>Essência Restaurante & Bar</strong>',
      'E-mail: contato@essencia.com.br',
      'Telefone: (15) 99885-0796',
      'Endereço: Rua Oscar Freire, 432 — Jardins, São Paulo/SP — CEP 01426-000',
    ],
  },
];

export default function TermsOfUse() {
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
            <FileText className="w-8 h-8 text-gold-400" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Termos de
            <span className="italic gold-gradient-text"> Uso</span>
          </h1>
          <p className="font-accent text-xl italic text-dark-300 mb-3">
            Leia atentamente os termos e condições de uso do nosso site.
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
            Ao continuar navegando no site, você declara estar ciente e de acordo com estes Termos.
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
