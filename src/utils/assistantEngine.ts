import { buildWhatsAppUrl, BUSINESS, SERVICES } from '../data/business';
import { getLiveBusinessStatus } from './businessHours';
import { normalizeText } from './priceFilter';

export interface AssistantActionLink {
  label: string;
  href: string;
  external?: boolean;
  isWhatsApp?: boolean;
}

export interface AssistantReply {
  text: string;
  links?: AssistantActionLink[];
}

function hasAny(normalizedInput: string, patterns: string[]): boolean {
  return patterns.some((pattern) => normalizedInput.includes(pattern));
}

function formatFullPriceList(): string {
  const corteBarba = SERVICES.filter((s) => s.category === 'Corte & Barba')
    .map((s) => `• ${s.name}: ${s.priceFormatted}`)
    .join('\n');
  const quimica = SERVICES.filter((s) => s.category === 'Química & Cor')
    .map((s) => `• ${s.name}${s.alias ? ` (${s.alias})` : ''}: ${s.priceFormatted}`)
    .join('\n');

  return [
    'Tabela oficial da Samuka\'s Barbearia:',
    '',
    'Corte & Barba',
    corteBarba,
    '',
    'Química & Cor',
    quimica,
    '',
    'Atendimento por ordem de chegada, de terça a sábado (09:00 às 18:30).',
  ].join('\n');
}

export function getWelcomeReply(now: Date = new Date()): AssistantReply {
  const status = getLiveBusinessStatus(now);
  return {
    text: `Olá! Sou o atendimento da ${BUSINESS.name}.\nAgora estamos: ${status.label}.\n\nPosso ajudar com preços, horário, endereço, produtos Two Brothers ou te encaminhar direto para o nosso WhatsApp oficial ${BUSINESS.whatsappDisplay}.`,
  };
}

export function generateAssistantReply(
  rawInput: string,
  now: Date = new Date()
): AssistantReply {
  const input = normalizeText(rawInput);
  const status = getLiveBusinessStatus(now);

  if (!input) {
    return {
      text: `Pode perguntar sobre tabela de preços, horários, endereço, ordem de chegada, produtos Two Brothers ou chamar no WhatsApp ${BUSINESS.whatsappDisplay}.`,
    };
  }

  // Greeting
  if (
    /^(oi|ola|bom dia|boa tarde|boa noite|e ai|eai|salve|fala|opa|tudo bem)\b/.test(input) &&
    input.split(/\s+/).length <= 4
  ) {
    return {
      text: `Olá! Tudo certo por aqui na ${BUSINESS.name}.\nStatus agora: ${status.label}.\nComo posso te ajudar hoje?`,
    };
  }

  // Official WhatsApp / contact inquiry
  if (hasAny(input, ['whatsapp', 'zap', 'wpp', 'telefone', 'fone', 'numero', 'ligar', 'contato', 'falar'])) {
    return {
      text: `Nosso WhatsApp oficial é ${BUSINESS.whatsappDisplay}.\n\nLembrando que o atendimento na barbearia é por ordem de chegada (sem agendamento com hora marcada), mas você pode tirar dúvidas sobre movimento ou serviços direto no WhatsApp.`,
      links: [
        {
          label: 'Chamar no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
          ),
          external: true,
          isWhatsApp: true,
        },
        { label: 'Abrir Instagram', href: BUSINESS.links.instagram, external: true },
      ],
    };
  }

  // Booking / walk-in / queue inquiry
  if (
    hasAny(input, [
      'agendar',
      'agendamento',
      'marcar',
      'hora marcada',
      'reserva',
      'reservar',
      'ordem de chegada',
      'fila',
      'movimento',
      'cheio',
      'espera',
    ])
  ) {
    return {
      text: `Não trabalhamos com agendamento prévio — o atendimento é exclusivamente por ordem de chegada.\n\nFuncionamos de terça a sábado, das 09:00 às 18:30.\nNo momento: ${status.label}.\n\nSe quiser consultar como está o movimento antes de vir, chame no WhatsApp ${BUSINESS.whatsappDisplay}.`,
      links: [
        {
          label: 'Consultar movimento no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vim pelo site da Samuka's Barbearia e gostaria de saber como está o movimento no atendimento por ordem de chegada."
          ),
          external: true,
          isWhatsApp: true,
        },
        { label: 'Como chegar no Maps', href: BUSINESS.links.maps, external: true },
      ],
    };
  }

  // Google Review
  if (hasAny(input, ['avaliar', 'avaliacao', 'review', 'estrela', 'nota', 'comentario', 'google'])) {
    if (
      hasAny(input, ['maps', 'rota', 'chegar', 'endereco', 'localizacao']) &&
      !hasAny(input, ['avaliar', 'avaliacao', 'review', 'estrela'])
    ) {
      // handled below in address
    } else {
      return {
        text: `Ficamos muito gratos pelo seu feedback! Você pode deixar sua avaliação diretamente na página oficial da ${BUSINESS.name} no Google.`,
        links: [{ label: 'Avaliar no Google', href: BUSINESS.links.review, external: true }],
      };
    }
  }

  // Instagram / Photos / Portfolio
  if (hasAny(input, ['instagram', 'insta', 'foto', 'fotos', 'trabalho', 'trabalhos', 'portfolio', 'perfil', 'rede social'])) {
    return {
      text: `Você pode ver cortes, pigmentações, luzes, reflexos e platinados (nevou) feitos na casa no nosso Instagram oficial: ${BUSINESS.instagramHandle}.`,
      links: [
        { label: 'Abrir @samukadocorteoficial', href: BUSINESS.links.instagram, external: true },
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vi os trabalhos da Samuka's Barbearia pelo site e gostaria de tirar uma dúvida sobre o atendimento."
          ),
          external: true,
          isWhatsApp: true,
        },
      ],
    };
  }

  // Two Brothers products (never invent prices)
  if (hasAny(input, ['two brothers', 'pomada', 'gel', 'produto', 'produtos', 'finalizacao', 'finalizador'])) {
    return {
      text: `Trabalhamos com a linha ${BUSINESS.productsLine.brand} (${BUSINESS.productsLine.items}) disponível na barbearia.\n\nOs valores e a disponibilidade dos produtos são informados diretamente no balcão ou pelo nosso WhatsApp ${BUSINESS.whatsappDisplay}.`,
      links: [
        {
          label: 'Consultar Two Brothers no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vim pelo site da Samuka's Barbearia e gostaria de saber sobre a disponibilidade e valores da linha Two Brothers (Pomada e Gel)."
          ),
          external: true,
          isWhatsApp: true,
        },
        { label: 'Como chegar na barbearia', href: BUSINESS.links.maps, external: true },
      ],
    };
  }

  // Address / Location / Route
  if (
    hasAny(input, [
      'endereco',
      'onde fica',
      'localizacao',
      'local',
      'mapa',
      'maps',
      'rota',
      'como chegar',
      'rua',
      'bairro',
      'cep',
      'jardim jordao',
      'jaboatao',
    ])
  ) {
    return {
      text: `Estamos localizados em:\n${BUSINESS.fullAddress}.\n\nStatus agora: ${status.label}.\nQualquer dúvida para chegar, fale conosco no WhatsApp ${BUSINESS.whatsappDisplay}.`,
      links: [
        { label: 'Traçar rota no Google Maps', href: BUSINESS.links.maps, external: true },
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vim pelo site da Samuka's Barbearia e gostaria de confirmar a referência para chegar até a Rua do Sol, Nº 26."
          ),
          external: true,
          isWhatsApp: true,
        },
      ],
    };
  }

  // Live Hours / Open status
  if (
    hasAny(input, [
      'horario',
      'horarios',
      'hora',
      'horas',
      'aberto',
      'aberta',
      'abre',
      'fechado',
      'fecha',
      'funciona',
      'funcionamento',
      'sabado',
      'domingo',
      'segunda',
      'terca',
      'quarta',
      'quinta',
      'sexta',
      'hoje',
    ])
  ) {
    return {
      text: `Status agora: ${status.label}.\n\nHorário de funcionamento:\n• Terça a Sábado: 09:00 às 18:30\n• Domingo e Segunda-feira: Fechado\n\nAtendimento por ordem de chegada. WhatsApp oficial: ${BUSINESS.whatsappDisplay}.`,
      links: [
        {
          label: 'Tirar dúvida no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o horário e o atendimento por ordem de chegada."
          ),
          external: true,
          isWhatsApp: true,
        },
        { label: 'Ver localização no Maps', href: BUSINESS.links.maps, external: true },
      ],
    };
  }

  // Specific service lookup
  const matchedServices = SERVICES.filter((service) => {
    const terms = [
      normalizeText(service.name),
      ...(service.alias ? [normalizeText(service.alias)] : []),
      ...service.keywords.map(normalizeText),
    ];
    return terms.some((term) => term.length >= 3 && input.includes(term));
  });

  const asksAllPrices = hasAny(input, [
    'preco',
    'precos',
    'valor',
    'valores',
    'tabela',
    'quanto custa',
    'servicos',
    'servico',
    'lista',
    'menu',
    'cardapio',
  ]);

  if (matchedServices.length > 0 && !(asksAllPrices && matchedServices.length === 0)) {
    if (
      asksAllPrices &&
      !hasAny(input, [
        'nevou',
        'platinado',
        'luzes',
        'reflexo',
        'coloracao',
        'pigment',
        'barba',
        'cantinho',
        'pezinho',
        'corte',
        'quimica',
      ])
    ) {
      return {
        text: formatFullPriceList(),
        links: [
          { label: 'Ir para a tabela de preços', href: '#precos' },
          {
            label: 'Tirar dúvida no WhatsApp',
            href: buildWhatsAppUrl(
              "Olá! Vi a tabela de preços no site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre os serviços no atendimento por ordem de chegada."
            ),
            external: true,
            isWhatsApp: true,
          },
        ],
      };
    }

    const lines = matchedServices.map(
      (s) => `• ${s.name}${s.alias ? ` (${s.alias})` : ''} — ${s.priceFormatted}\n  ${s.description}`
    );

    const primaryService = matchedServices[0];
    const serviceLabel = primaryService.alias
      ? `${primaryService.name} (${primaryService.alias})`
      : primaryService.name;

    return {
      text: `Confira os valores na nossa tabela oficial:\n\n${lines.join('\n\n')}\n\nAtendimento por ordem de chegada (${status.label}).`,
      links: [
        {
          label: `Perguntar sobre ${primaryService.name} no WhatsApp`,
          href: buildWhatsAppUrl(
            `Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre ${serviceLabel} (${primaryService.priceFormatted}) no atendimento por ordem de chegada.`
          ),
          external: true,
          isWhatsApp: true,
        },
        { label: 'Ver tabela completa', href: '#precos' },
      ],
    };
  }

  if (asksAllPrices) {
    return {
      text: formatFullPriceList(),
      links: [
        { label: 'Ir para a tabela de preços', href: '#precos' },
        {
          label: 'Tirar dúvida no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vi a tabela de preços no site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento por ordem de chegada."
          ),
          external: true,
          isWhatsApp: true,
        },
      ],
    };
  }

  // Thanks / closing
  if (hasAny(input, ['obrigado', 'obrigada', 'valeu', 'vlw', 'tmj', 'show', 'perfeito'])) {
    return {
      text: `Por nada! Quando quiser dar aquele trato no visual, esperamos você na ${BUSINESS.streetAddress} — Jardim Jordão. Se precisar falar direto com a barbearia, nosso WhatsApp é ${BUSINESS.whatsappDisplay}.`,
      links: [
        { label: 'Avaliar no Google', href: BUSINESS.links.review, external: true },
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(
            "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
          ),
          external: true,
          isWhatsApp: true,
        },
      ],
    };
  }

  // Fallback with real channels including official WhatsApp
  return {
    text: `Posso te passar rapidamente:\n• Tabela oficial de preços (Corte, Barba, Só cantinho, Pigmento, Luzes, Reflexo, Coloração e Platinado/Nevou)\n• Horário ao vivo (${status.label})\n• WhatsApp oficial: ${BUSINESS.whatsappDisplay}\n\nToque em uma das opções abaixo ou chame direto no WhatsApp.`,
    links: [
      {
        label: 'Falar no WhatsApp',
        href: buildWhatsAppUrl(
          "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
        ),
        external: true,
        isWhatsApp: true,
      },
      { label: 'Como chegar no Maps', href: BUSINESS.links.maps, external: true },
    ],
  };
}
