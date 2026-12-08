// Add LinkedIn posts in display order. Use the full URN from the official embed.
export const achievementPosts = [
  { urn: 'urn:li:ugcPost:7535305710738313216', height: 1025 },
  { urn: 'urn:li:ugcPost:7528655555490582528', height: 1886 },
];

export const hackathonProjects = [
  {
    key: 'atlas',
    title: 'Atlas',
    event: 'Hackathon Oracle · ONE G10',
    description: {
      pt: 'O Atlas transforma o material de estudo em trilhas, exercícios e conversas com tutores que citam as fontes.',
      en: 'Atlas turns study material into learning paths, exercises and conversations with tutors that cite their sources.',
    },
    href: '/work/novamente-atlas/',
  },
  {
    key: 'simpay',
    title: 'SimPay',
    event: 'Solana',
    description: {
      pt: 'O SimPay conecta pagamentos em PIX à Solana e simula o checkout do ponto de vista de quem vende.',
      en: 'SimPay connects Brazilian PIX payments to Solana and simulates checkout from the merchant’s perspective.',
    },
    href: 'https://simpay.tech/',
  },
  {
    key: 'kitty',
    title: 'ScriptKitty Live',
    event: 'Hack Brasil',
    description: {
      pt: 'O ScriptKitty Live mostra, em laboratório, como uma mudança de permissão altera o alcance de um agente.',
      en: 'ScriptKitty Live shows how a permission change alters what an agent can reach in a lab.',
    },
    href: 'https://scriptkitty-live.vercel.app/',
  },
] as const;
