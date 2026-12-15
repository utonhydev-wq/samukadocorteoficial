export type ServiceCategory = 'Corte & Barba' | 'Química & Cor';

export interface ServiceItem {
  id: string;
  name: string;
  alias?: string;
  price: number;
  priceFormatted: string;
  category: ServiceCategory;
  description: string;
  keywords: string[];
}

export interface HighlightPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: { label: string; detail: string }[];
  categoryFilter: ServiceCategory | 'Todos';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
  external?: boolean;
}

export interface WeeklyScheduleRow {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  label: string;
  hours: string;
  isOpenDay: boolean;
}

export const BUSINESS = {
  name: "Samuka's Barbearia",
  segment: 'Barbearia masculina clássica e contemporânea',
  neighborhood: 'Jardim Jordão',
  cityState: 'Jaboatão dos Guararapes - PE',
  streetAddress: 'Rua do Sol, Nº 26',
  cep: '54320-320',
  fullAddress: 'Rua do Sol, Nº 26 — Jardim Jordão, Jaboatão dos Guararapes - PE, CEP 54320-320',
  hoursSummary: 'Terça a Sábado, das 09:00 às 18:30',
  closedDaysSummary: 'Domingo e Segunda-feira: Fechado',
  serviceMode: 'Ordem de chegada',
  logoSrc: 'https://i.postimg.cc/J0L2PtRW/logo-oficial.jpg',
  logoFallbackSrc: '/logo-samukas.jpg',
  instagramHandle: '@samukadocorteoficial',
  whatsappDisplay: '(81) 98779-1397',
  whatsappTel: '+5581987791397',
  productsLine: {
    brand: 'Two Brothers',
    items: 'Pomada e Gel de finalização',
    note: 'Disponíveis na barbearia para manter o corte alinhado no dia a dia. Consulte disponibilidade e valores diretamente no balcão ou pelo WhatsApp.',
  },
  links: {
    maps: 'https://maps.app.goo.gl/Na2qLiD3frcEfKML8',
    review: 'https://search.google.com/local/writereview?placeid=ChIJYQXOYMjhqgcR0vshXRgPsPE',
    instagram: 'https://www.instagram.com/samukadocorteoficial?igshid=MzNlNGNkZWQ4Mg%3D%3D',
    whatsappBase: 'https://wa.me/5581987791397',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.links.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte',
    name: 'Corte',
    price: 30,
    priceFormatted: 'R$ 30,00',
    category: 'Corte & Barba',
    description: 'Corte masculino clássico ou degradê com acabamento preciso na régua.',
    keywords: ['corte', 'degrade', 'fade', 'social', 'tesoura', 'maquina', 'cabelo'],
  },
  {
    id: 'barba',
    name: 'Barba',
    price: 10,
    priceFormatted: 'R$ 10,00',
    category: 'Corte & Barba',
    description: 'Desenho, alinhamento e acabamento limpo da barba.',
    keywords: ['barba', 'bigode', 'navalha', 'alinhamento'],
  },
  {
    id: 'so-cantinho',
    name: 'Só cantinho',
    price: 10,
    priceFormatted: 'R$ 10,00',
    category: 'Corte & Barba',
    description: 'Acabamento de contorno, pezinho e costeletas para manter o corte em dia.',
    keywords: ['cantinho', 'so cantinho', 'pezinho', 'contorno', 'acabamento', 'disfarce'],
  },
  {
    id: 'corte-pigmento',
    name: 'Corte + Pigmento',
    price: 40,
    priceFormatted: 'R$ 40,00',
    category: 'Corte & Barba',
    description: 'Corte completo combinado com pigmentação para realçar o desenho e o contorno.',
    keywords: ['pigmento', 'pigmentacao', 'corte + pigmento', 'preenchimento', 'realce'],
  },
  {
    id: 'luzes-corte',
    name: 'Luzes + corte',
    price: 70,
    priceFormatted: 'R$ 70,00',
    category: 'Química & Cor',
    description: 'Aplicação de luzes com finalização completa no corte.',
    keywords: ['luzes', 'mechas', 'clareamento', 'quimica'],
  },
  {
    id: 'reflexo-corte',
    name: 'Reflexo + corte',
    price: 75,
    priceFormatted: 'R$ 75,00',
    category: 'Química & Cor',
    description: 'Reflexo alinhado com contraste marcante já incluso com o corte.',
    keywords: ['reflexo', 'reflexo alinhado', 'mechas', 'quimica'],
  },
  {
    id: 'coloracao-corte',
    name: 'Coloração + corte',
    price: 75,
    priceFormatted: 'R$ 75,00',
    category: 'Química & Cor',
    description: 'Coloração uniforme dos fios acompanhada do corte na régua.',
    keywords: ['coloracao', 'pintura', 'tinta', 'cor', 'tingir', 'quimica'],
  },
  {
    id: 'platinado-corte',
    name: 'Platinado + corte',
    alias: 'Nevou',
    price: 80,
    priceFormatted: 'R$ 80,00',
    category: 'Química & Cor',
    description: 'Descoloração global (Nevou) matizada com corte incluso.',
    keywords: ['platinado', 'nevou', 'descoloracao', 'global', 'branco', 'quimica'],
  },
];

export const HIGHLIGHT_PILLARS: HighlightPillar[] = [
  {
    id: 'corte-acabamento',
    number: '01',
    title: 'Corte & Acabamento',
    summary: 'Do corte clássico ao degradê bem marcado, mantendo o contorno alinhado durante a semana.',
    items: [
      { label: 'Corte', detail: 'R$ 30,00' },
      { label: 'Só cantinho', detail: 'R$ 10,00' },
      { label: 'Barba', detail: 'R$ 10,00' },
    ],
    categoryFilter: 'Corte & Barba',
  },
  {
    id: 'pigmentacao-estilo',
    number: '02',
    title: 'Pigmentação & Estilo',
    summary: 'Definição nítida de linha e acabamento com produtos da linha Two Brothers disponíveis na casa.',
    items: [
      { label: 'Corte + Pigmento', detail: 'R$ 40,00' },
      { label: 'Linha Two Brothers', detail: 'Pomada e Gel' },
    ],
    categoryFilter: 'Corte & Barba',
  },
  {
    id: 'quimica-nevou',
    number: '03',
    title: 'Química & Nevou',
    summary: 'Procedimentos de cor e descoloração completos, sempre com o corte já incluído no valor.',
    items: [
      { label: 'Luzes + corte', detail: 'R$ 70,00' },
      { label: 'Reflexo / Coloração + corte', detail: 'R$ 75,00' },
      { label: 'Platinado + corte (Nevou)', detail: 'R$ 80,00' },
    ],
    categoryFilter: 'Química & Cor',
  },
];

export const WEEKLY_SCHEDULE: WeeklyScheduleRow[] = [
  { dayIndex: 1, label: 'Segunda-feira', hours: 'Fechado', isOpenDay: false },
  { dayIndex: 2, label: 'Terça-feira', hours: '09:00 às 18:30', isOpenDay: true },
  { dayIndex: 3, label: 'Quarta-feira', hours: '09:00 às 18:30', isOpenDay: true },
  { dayIndex: 4, label: 'Quinta-feira', hours: '09:00 às 18:30', isOpenDay: true },
  { dayIndex: 5, label: 'Sexta-feira', hours: '09:00 às 18:30', isOpenDay: true },
  { dayIndex: 6, label: 'Sábado', hours: '09:00 às 18:30', isOpenDay: true },
  { dayIndex: 0, label: 'Domingo', hours: 'Fechado', isOpenDay: false },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'ordem-de-chegada',
    question: 'Precisa agendar horário ou é por ordem de chegada?',
    answer:
      'O atendimento na Samuka\'s Barbearia é 100% por ordem de chegada, sem agendamento prévio. Basta comparecer de terça a sábado, entre 09:00 e 18:30.',
  },
  {
    id: 'dias-horarios',
    question: 'Quais dias e horários a Samuka\'s Barbearia funciona?',
    answer:
      'Funcionamos de terça a sábado, das 09:00 às 18:30. Aos domingos e segundas-feiras a barbearia permanece fechada.',
  },
  {
    id: 'localizacao',
    question: 'Onde fica localizada a barbearia?',
    answer:
      'Estamos na Rua do Sol, Nº 26 — Jardim Jordão, Jaboatão dos Guararapes - PE, CEP 54320-320. Você pode abrir a rota direto no Google Maps.',
    linkLabel: 'Traçar rota no Google Maps',
    linkHref: BUSINESS.links.maps,
    external: true,
  },
  {
    id: 'quimica-pigmentacao',
    question: 'Vocês fazem Platinado (Nevou), Luzes, Reflexo e Pigmentação?',
    answer:
      'Sim. Na nossa tabela oficial, todos esses serviços já incluem o corte: Corte + Pigmento (R$ 40,00), Luzes + corte (R$ 70,00), Reflexo + corte (R$ 75,00), Coloração + corte (R$ 75,00) e Platinado + corte / Nevou (R$ 80,00).',
  },
  {
    id: 'fotos-trabalhos',
    question: 'Onde posso ver fotos dos cortes e trabalhos realizados?',
    answer:
      'Os resultados reais de cortes, pigmentações, luzes, reflexos e platinados são publicados regularmente no nosso perfil oficial do Instagram.',
    linkLabel: 'Ver @samukadocorteoficial no Instagram',
    linkHref: BUSINESS.links.instagram,
    external: true,
  },
];
