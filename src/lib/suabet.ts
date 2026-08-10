export const CHECKOUT_URL = "https://pay.cakto.com.br/gx48kzq_1031649";

export const ASSETS = {
  logo: "https://i.imgur.com/Kfi13ea.png",
  panel: "https://i.imgur.com/8WviZLJ.jpeg",
  art: "https://i.imgur.com/hupgFJ4.png",
} as const;

export const PRICE = {
  from: "R$ 297,90",
  now: "R$ 97,90",
  nowShort: "R$97,90",
} as const;

export type Feature = { title: string; description: string; icon: string };

export const FEATURES: Feature[] = [
  {
    title: "Painel Administrativo",
    description:
      "Tenha o controle da estrutura da sua plataforma através de um painel centralizado.",
    icon: "LayoutDashboard",
  },
  {
    title: "100% Personalizável",
    description: "Adapte nome, logo, cores, banners e identidade visual ao seu projeto.",
    icon: "Palette",
  },
  {
    title: "Cassino Completo",
    description:
      "Uma estrutura preparada para organizar a experiência e os recursos da plataforma.",
    icon: "Dices",
  },
  {
    title: "Gestão de Usuários",
    description: "Visualize e gerencie os usuários cadastrados através do painel.",
    icon: "Users",
  },
  {
    title: "Carteira & Movimentações",
    description: "Acompanhe informações e movimentações da plataforma de forma centralizada.",
    icon: "Wallet",
  },
  {
    title: "Bônus & Promoções",
    description: "Estrutura preparada para criação e gerenciamento de campanhas promocionais.",
    icon: "Gift",
  },
  {
    title: "Programa de Indicação",
    description: "Recursos para trabalhar indicações e crescimento da base.",
    icon: "Share2",
  },
  {
    title: "Área do Jogador",
    description: "Cadastro, login, conta individual e experiência personalizada.",
    icon: "UserCircle2",
  },
  {
    title: "Desktop + Mobile",
    description: "Interface responsiva preparada para computadores, tablets e celulares.",
    icon: "MonitorSmartphone",
  },
  {
    title: "Código-Fonte Completo",
    description:
      "Tenha acesso à estrutura do projeto para personalizar e evoluir sua plataforma.",
    icon: "Code2",
  },
  {
    title: "Comunidade Exclusiva",
    description: "Acesso a conteúdos, novidades e comunidade de compradores.",
    icon: "MessagesSquare",
  },
  {
    title: "Acesso Imediato",
    description: "Receba as informações de acesso após a confirmação da compra.",
    icon: "Zap",
  },
];

/**
 * DEMONSTRAÇÃO / PLACEHOLDER
 * Substituir por provas verificadas quando disponíveis.
 */
export type Testimonial = {
  highlight: string;
  text: string;
  name: string;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    highlight: "R$ 10 MIL\nEM 4 DIAS",
    text: "Entrei sem conhecer praticamente nada desse mercado. Coloquei meu projeto no ar e em quatro dias já tinha movimentado R$10 mil pela plataforma.",
    name: "João Santos",
    initials: "JS",
  },
  {
    highlight: "PROJETO\nFORA DO PAPEL",
    text: "Eu sempre achei que ter uma casa de apostas exigia uma estrutura gigantesca. Quando conheci a solução, consegui finalmente começar meu projeto.",
    name: "Arthur Gabriel",
    initials: "AG",
  },
  {
    highlight: "SEM COMEÇAR\nDO ZERO",
    text: "A maior surpresa foi já receber uma estrutura que eu pudesse personalizar. Economizei muito tempo comparado a começar do zero.",
    name: "Rafael Porto",
    initials: "RP",
  },
  {
    highlight: "R$ 18.490\nEM 12 DIAS",
    text: "R$ 18.490 movimentados em 12 dias. Eu já acompanhava esse mercado há bastante tempo, mas nunca tinha imaginado começar um projeto próprio. Foi aí que resolvi entrar para o outro lado.",
    name: "Lidia Martins",
    initials: "LM",
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "O que eu recebo depois da compra?",
    a: "Você recebe acesso à solução SuaBet e às informações necessárias para acessar os materiais incluídos na oferta.",
  },
  {
    q: "Eu preciso saber programar?",
    a: "A estrutura já está desenvolvida. O nível de conhecimento necessário depende das personalizações e configurações que você pretende realizar.",
  },
  {
    q: "Posso colocar minha própria marca?",
    a: "Sim. A estrutura foi pensada para permitir personalização de identidade visual e elementos do projeto.",
  },
  {
    q: "Existe mensalidade?",
    a: "Não. O valor de R$97,90 desta oferta é cobrado uma única vez.",
  },
  {
    q: "O acesso é imediato?",
    a: "Após a confirmação do pagamento, as informações de acesso são enviadas ao comprador.",
  },
  {
    q: "Funciona no celular?",
    a: "A interface é responsiva e preparada para desktop e dispositivos móveis.",
  },
];

export const VALUE_STACK = [
  "SuaBet — Plataforma Completa",
  "Código-fonte",
  "Painel administrativo",
  "Versão desktop",
  "Versão mobile",
  "Estrutura personalizável",
  "Comunidade exclusiva",
  "Acesso imediato",
];
