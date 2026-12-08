import type { Metadata } from 'next';
import './globals.css';
import './portfolio.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://andrecodexvictor.github.io'),
  title: {
    default: 'André Victor · Software Engineering',
    template: '%s · André Victor',
  },
  description:
    'Engineering portfolio of André Victor, a full stack developer and applied AI engineer. Explore hackathon projects and academic work at IFBA, including GEAR and FrameSIM.',
  keywords: [
    'André Victor',
    'André Victor Andrade Oliveira Santos',
    'AI Engineer',
    'Applied AI',
    'Software Engineer',
    'LangGraph',
    'Model Context Protocol',
    'MCP',
    'Oracle Cloud Infrastructure',
    'RAG',
    'GEAR Framework',
    'GP-PME',
    'IFBA',
    'Next.js',
    'TypeScript',
    'Python',
    'FastAPI',
  ],
  authors: [{ name: 'André Victor Andrade Oliveira Santos', url: 'https://andrecodexvictor.github.io/' }],
  creator: 'André Victor Andrade Oliveira Santos',
  alternates: {
    canonical: 'https://andrecodexvictor.github.io/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['pt_BR'],
    url: 'https://andrecodexvictor.github.io/',
    siteName: 'André Victor · Engineering Portfolio',
    title: 'André Victor · Full Stack Developer & Applied AI Engineer',
    description:
      'Hackathon projects include Atlas, SimPay and ScriptKitty Live. Academic work includes GEAR and FrameSIM.',
    images: [
      {
        url: '/images/andre-victor-wordmark.png',
        width: 1200,
        height: 630,
        alt: 'André Victor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'André Victor · Full Stack Developer & Applied AI Engineer',
    description:
      'Hackathon projects, academic research and AI systems built by André Victor.',
    images: ['/images/andre-victor-wordmark.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/images/logo-cdx.png', sizes: 'any', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/images/logo-cdx.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://andrecodexvictor.github.io/#person',
      name: 'André Victor Andrade Oliveira Santos',
      alternateName: 'André Victor',
      jobTitle: 'Full Stack Developer & Applied AI Engineer | Forward Deployed Engineering | AI Harness Engineering',
      url: 'https://andrecodexvictor.github.io/',
      email: 'mailto:andrevictorandrade@gmail.com',
      sameAs: [
        'https://github.com/andrecodexvictor',
        'https://www.linkedin.com/in/andr%C3%A9-victor-andrade-oliveira-santos-22b142208/',
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Instituto Federal da Bahia (IFBA) — Campus Vitória da Conquista',
      },
      knowsAbout: [
        'Applied Artificial Intelligence',
        'Retrieval-Augmented Generation (RAG)',
        'LangGraph',
        'Model Context Protocol (MCP)',
        'TypeScript',
        'Python',
        'FastAPI',
        'Next.js',
        'Oracle Cloud Infrastructure (OCI)',
        'IT Governance for SMEs (GEAR / GP-PME)',
      ],
    },
    {
      '@type': 'Book',
      '@id': 'https://andrecodexvictor.github.io/work/gear/#book',
      name: 'GEAR — Gestão, Execução, Agilidade e Risco: Guia Operacional de TI para Pequenas e Médias Empresas',
      author: { '@id': 'https://andrecodexvictor.github.io/#person' },
      bookEdition: '2026.10',
      inLanguage: ['pt-BR', 'en'],
      url: 'https://andrecodexvictor.github.io/work/gear/',
      about:
        'Minimum Viable Governance (MVG) framework for SMEs built on three pillars (Essential Governance, Agile Execution, Critical Security) and a transversal optional AI layer under human verification.',
    },
  ],
};

const preferenceBootstrapScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('av_editorial_theme')||localStorage.getItem('andre-design-theme');var theme=(t==='light')?'light':'dark';d.setAttribute('data-theme',theme);d.classList.toggle('dark',theme==='dark');d.removeAttribute('data-accent');var l=localStorage.getItem('av_editorial_lang');if(l==='pt'||l==='en'){d.lang=l==='pt'?'pt-BR':'en';}}catch(e){}})();`;

// Arm the first-visit name reveal before paint. A delayed bundle must never cover the page indefinitely.
const introBootstrapScript = `(function () {
  try {
    if (location.pathname !== '/' || location.hash || sessionStorage.getItem('av_name_intro') ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('av_name_intro', 'seen');
    document.documentElement.setAttribute('data-name-intro', '');
    setTimeout(function () { document.documentElement.removeAttribute('data-name-intro'); }, 3200);
  } catch (e) {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceBootstrapScript }} />
        <script dangerouslySetInnerHTML={{ __html: introBootstrapScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
