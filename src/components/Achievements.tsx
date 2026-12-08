'use client';

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import type { Language } from '@/config/i18n';
import { PORTFOLIO_CERTIFICATES } from '@/content/credentials';
import { achievementPosts } from '@/content/portfolio-highlights';
import styles from './Achievements.module.css';

function Carousel<T>({
  title,
  lang,
  items,
  children,
  className,
  heading: Heading = 'h3',
}: {
  title: string;
  lang: Language;
  items: readonly T[];
  children: (item: T, index: number) => ReactNode;
  className?: string;
  heading?: 'h3' | 'h5';
}) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const carouselRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const slideId = useId();
  const lastIndex = items.length - 1;
  const pt = lang === 'pt';

  if (!items.length) return null;

  function goTo(target: number) {
    const next = Math.max(0, Math.min(lastIndex, target));
    if (next === index) return;

    const carousel = carouselRef.current;
    const header = headerRef.current;
    if (
      carousel && header &&
      header.getBoundingClientRect().top > carousel.getBoundingClientRect().top + 1
    ) {
      carousel.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    setIndex(next);
  }

  function onControlsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    switch (event.key) {
      case 'ArrowLeft':
        goTo(index - 1);
        break;
      case 'ArrowRight':
        goTo(index + 1);
        break;
      case 'Home':
        goTo(0);
        break;
      case 'End':
        goTo(lastIndex);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  function onTouchStart(event: TouchEvent<HTMLElement>) {
    if (
      event.touches.length !== 1 ||
      (event.target instanceof Element && event.target.closest('a, button'))
    ) {
      touchStart.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const horizontal = touch.clientX - start.x;
    const vertical = touch.clientY - start.y;
    if (Math.abs(horizontal) >= 48 && Math.abs(horizontal) > 2 * Math.abs(vertical)) {
      goTo(index + (horizontal < 0 ? 1 : -1));
    }
  }

  return (
    <section
      ref={carouselRef}
      className={className}
      aria-labelledby={headingId}
      aria-roledescription={pt ? 'carrossel' : 'carousel'}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <div ref={headerRef} className={styles.header}>
        <Heading id={headingId}>{title}</Heading>
        {lastIndex > 0 && (
          <div className={styles.controls} onKeyDown={onControlsKeyDown}>
            <button
              type="button"
              aria-controls={slideId}
              aria-disabled={index === 0}
              aria-label={pt ? 'Anterior' : 'Previous'}
              onClick={() => goTo(index - 1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <span role="status" aria-atomic="true">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              aria-controls={slideId}
              aria-disabled={index === lastIndex}
              aria-label={pt ? 'Próximo' : 'Next'}
              onClick={() => goTo(index + 1)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <div
        id={slideId}
        role="group"
        aria-roledescription="slide"
        aria-label={pt ? `${index + 1} de ${items.length}` : `${index + 1} of ${items.length}`}
      >
        {children(items[index], index)}
      </div>
    </section>
  );
}

export default function Achievements({ lang }: { lang: Language }) {
  const pt = lang === 'pt';
  const postsHeading = useId();
  return (
    <section id="achievements" className="section frame">
      <h2>{pt ? 'Conquistas' : 'Achievements'}</h2>
      <div className={styles.collections}>
        <Carousel
          title={pt ? 'Certificações' : 'Certifications'}
          lang={lang}
          items={PORTFOLIO_CERTIFICATES}
          className={styles.certificates}
        >
          {(cert) => cert.badgeImage ? (
            <div className={styles.medalSlide}>
              <a className={styles.medalLink} href={cert.verifyUrl}>
                <Image
                  className={styles.badge}
                  src={cert.badgeImage}
                  alt={cert.title[lang]}
                  width={240}
                  height={258}
                />
              </a>
            </div>
          ) : (
            <article className={styles.certificate}>
              <div className={styles.certBrand}>
                <Award size={24} strokeWidth={1.4} aria-hidden="true" />
                {cert.issuer}
              </div>
              <div className={styles.certDetails}>
                <h4>{cert.title[lang]}</h4>
                <p>{cert.date[lang]} · ID {cert.certificateId}</p>
              </div>
              <a className="text-link" href={cert.verifyUrl}>
                {pt ? 'Site do emissor' : 'Issuer website'}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          )}
        </Carousel>
        <section aria-labelledby={postsHeading}>
          <h3 id={postsHeading}>{pt ? 'Publicações no LinkedIn' : 'LinkedIn posts'}</h3>
          <div className={styles.posts}>
            {achievementPosts.map((post) => (
              <article key={post.href} className={styles.post}>
                <h4>{post.title[lang]}</h4>
                <p>{post.summary[lang]}</p>
                <a className="text-link" href={post.href}>
                  {pt ? 'Ler no LinkedIn' : 'Read on LinkedIn'}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Carousel
                  title={pt ? 'Fotos' : 'Photos'}
                  lang={lang}
                  items={post.photos}
                  className={styles.gallery}
                  heading="h5"
                >
                  {(photo) => (
                    <div className={styles.photo}>
                      <Image
                        src={photo.src}
                        alt={photo.alt[lang]}
                        width={photo.width}
                        height={photo.height}
                      />
                    </div>
                  )}
                </Carousel>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
