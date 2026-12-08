'use client';

import Image from 'next/image';
import { Moon, Sun } from 'lucide-react';
import { useStoredLang, useStoredTheme } from '@/utils/security';

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [lang, setLang] = useStoredLang();
  const [theme, setTheme] = useStoredTheme();
  const pt = lang === 'pt';
  const base = home ? '' : '/';
  return (
    <header className="site-head">
      <div className="frame head-inner">
        <a
          className="cdx"
          href={base + '#top'}
          aria-label={pt ? 'André Victor, início' : 'André Victor, home'}
        >
          <Image
            src="/images/cdx-wordmark.webp"
            width={240}
            height={76}
            alt="CDX"
          />
        </a>
        <nav aria-label={pt ? 'Navegação principal' : 'Main navigation'}>
          <a href={base + '#work'}>{pt ? 'Projetos' : 'Projects'}</a>
          <a href={base + '#journey'}>{pt ? 'Trajetória' : 'Journey'}</a>
          <a href={base + '#contact'}>{pt ? 'Contato' : 'Contact'}</a>
        </nav>
        <div className="head-tools">
          <button
            onClick={() => setLang(pt ? 'en' : 'pt')}
            aria-label={pt ? 'Switch to English' : 'Mudar para português'}
          >
            {pt ? 'EN' : 'PT'}
          </button>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={pt ? 'Alternar tema' : 'Toggle theme'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
