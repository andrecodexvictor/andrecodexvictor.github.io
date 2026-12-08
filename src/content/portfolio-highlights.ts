import type { Language } from '@/config/i18n';

type PostPhoto = {
  src: string;
  width: number;
  height: number;
  alt: Record<Language, string>;
};

type AchievementPost = {
  title: Record<Language, string>;
  summary: Record<Language, string>;
  href: string;
  photos: readonly PostPhoto[];
};

export const achievementPosts: readonly AchievementPost[] = [
  {
    title: {
      en: 'Third place at NASA Space Apps',
      pt: 'Terceiro lugar no NASA Space Apps',
    },
    summary: {
      en: 'Our team, Aviões e Códigos, placed third in Vitória da Conquista with ASTRA, an interactive astronaut training experience for children. I helped shape its architecture and turn the training missions into a playable prototype.',
      pt: 'Nossa equipe, Aviões e Códigos, ficou em terceiro lugar em Vitória da Conquista com o ASTRA, uma experiência interativa de treinamento de astronautas para crianças. Ajudei a definir a arquitetura e transformar as missões em um protótipo jogável.',
    },
    href: 'https://lnkd.in/p/d-UR9kat',
    photos: [
      {
        src: '/images/achievements/astra/team-trophies.webp',
        width: 480,
        height: 640,
        alt: {
          en: 'The five members of Aviões e Códigos holding their trophies',
          pt: 'Os cinco integrantes da equipe Aviões e Códigos com seus troféus',
        },
      },
      {
        src: '/images/achievements/astra/trophy-circle.webp',
        width: 480,
        height: 640,
        alt: {
          en: 'The team holds its five Space Apps trophies together in a circle',
          pt: 'A equipe reúne os cinco troféus do Space Apps em círculo',
        },
      },
      {
        src: '/images/achievements/astra/team-hub-conquista.webp',
        width: 800,
        height: 600,
        alt: {
          en: 'The ASTRA team seated in front of the Hub Conquista display',
          pt: 'Equipe do ASTRA sentada em frente ao painel do Hub Conquista',
        },
      },
      {
        src: '/images/achievements/astra/space-apps-stage.webp',
        width: 480,
        height: 640,
        alt: {
          en: 'Three team members in front of the NASA Space Apps 2026 stage display',
          pt: 'Três integrantes da equipe em frente ao painel do NASA Space Apps 2026',
        },
      },
      {
        src: '/images/achievements/astra/astra-at-hackathon.webp',
        width: 480,
        height: 851,
        alt: {
          en: 'The ASTRA prototype on a laptop at the hackathon',
          pt: 'Protótipo do ASTRA aberto em um notebook durante o hackathon',
        },
      },
      {
        src: '/images/achievements/astra/team-at-work.webp',
        width: 800,
        height: 600,
        alt: {
          en: 'The team working around a table with the ASTRA prototype open',
          pt: 'A equipe trabalhando ao redor de uma mesa com o protótipo do ASTRA aberto',
        },
      },
      {
        src: '/images/achievements/astra/participants-with-trophies.webp',
        width: 786,
        height: 775,
        alt: {
          en: 'Hackathon participants posing together with their trophies',
          pt: 'Participantes do hackathon posando juntos com seus troféus',
        },
      },
      {
        src: '/images/achievements/astra/space-apps-group.webp',
        width: 1280,
        height: 720,
        alt: {
          en: 'NASA Space Apps participants and organizers in a group photo in Vitória da Conquista',
          pt: 'Participantes e organizadores do NASA Space Apps em uma foto de grupo em Vitória da Conquista',
        },
      },
    ],
  },
  {
    title: {
      en: 'First place at the ONE G10 Hackathon',
      pt: 'Primeiro lugar no Hackathon ONE G10',
    },
    summary: {
      en: 'Team 4 won with NovaMente Atlas, a study workspace that links answers to the original passages. I led the system architecture and worked across the stack to preserve learning progress and run the demo live on Oracle Cloud.',
      pt: 'A Equipe 4 venceu com o NovaMente Atlas, uma plataforma de estudos que conecta as respostas aos trechos originais. Liderei a arquitetura e trabalhei em toda a stack para salvar o progresso de estudo e rodar a demonstração ao vivo na Oracle Cloud.',
    },
    href: 'https://lnkd.in/p/d_9D3vaX',
    photos: [
      {
        src: '/images/achievements/atlas/first-place-announcement.webp',
        width: 1280,
        height: 719,
        alt: {
          en: 'ONE G10 grand final announcement naming Team 4 and NovaMente Atlas as the first-place winners',
          pt: 'Anúncio da final do ONE G10 com a Equipe 4 e o NovaMente Atlas em primeiro lugar',
        },
      },
      {
        src: '/images/achievements/atlas/champion-team.webp',
        width: 697,
        height: 696,
        alt: {
          en: 'Champion team graphic showing the members of Team 4',
          pt: 'Imagem da equipe campeã com a lista de integrantes da Equipe 4',
        },
      },
      {
        src: '/images/achievements/atlas/one-certificate.webp',
        width: 1280,
        height: 720,
        alt: {
          en: 'André Victor’s certificate for first place at the ONE G10 Brazil Hackathon',
          pt: 'Certificado de André Victor pelo primeiro lugar no Hackathon ONE G10 Brasil',
        },
      },
      {
        src: '/images/achievements/atlas/live-presentation.webp',
        width: 480,
        height: 599,
        alt: {
          en: 'Screenshot of the team presenting NovaMente Atlas live',
          pt: 'Captura da apresentação ao vivo do NovaMente Atlas pela equipe',
        },
      },
    ],
  },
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
