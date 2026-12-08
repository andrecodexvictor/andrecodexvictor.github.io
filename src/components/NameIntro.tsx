'use client';

import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';

export default function NameIntro() {
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = intro.current;
    const root = document.documentElement;
    if (!element || !root.hasAttribute('data-name-intro')) return;

    const listeners = new AbortController();
    const finish = () => {
      root.removeAttribute('data-name-intro');
      listeners.abort();
    };
    const trace = element.querySelector('.intro-trace');
    const timeline = createTimeline({ autoplay: false, onComplete: finish })
      .add(element.querySelectorAll('.intro-surname'), {
        y: ['75%', '0%'],
        opacity: [0, 1],
        duration: 530,
        ease: 'outExpo',
      }, 70);
    if (trace) {
      timeline.add(trace, {
        x: ['-.7em', '0em'], opacity: [0, 1], duration: 450, ease: 'outCubic',
      }, 210).add(trace, { opacity: 0, duration: 180 }, 840);
    }
    timeline.add(element, { opacity: [1, 0], duration: 320, ease: 'outQuad' }, 1180);

    const dismiss = () => {
      timeline.pause();
      finish();
    };
    const { signal } = listeners;
    window.addEventListener('keydown', dismiss, { signal });
    window.addEventListener('wheel', dismiss, { signal, passive: true });
    window.addEventListener('scroll', dismiss, { signal, passive: true });
    window.addEventListener('pointerdown', dismiss, { signal });
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', dismiss, { signal });
    if (window.scrollY > 0) dismiss();
    else timeline.play();
    return () => {
      listeners.abort();
      timeline.revert();
    };
  }, []);

  return (
    <div className="name-intro" ref={intro} aria-hidden="true">
      <div className="intro-signature">
        <span className="word-mask"><span className="intro-word">André</span></span>{' '}
        <span className="word-mask"><i className="intro-word intro-surname">Victor</i></span>
        <span className="intro-trace" />
      </div>
    </div>
  );
}
