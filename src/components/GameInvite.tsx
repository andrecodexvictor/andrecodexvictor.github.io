'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';

export default function GameInvite({ pt }: { pt: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => {
      if (!visible || motion.matches || userPaused.current) el.pause();
      else void el.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      el.pause();
    };
  }, []);
  return (
    <section className="game-invite">
      <div className="frame game-layout">
        <div>
          <p className="accent-label">24 Podiums</p>
          <h2>{pt ? 'Jogue meu jogo' : 'Play my game'}</h2>
          <a className="primary-action" href="https://24podiums.com/">
            {pt ? 'Ir para o grid' : 'Join the grid'} <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="turntable">
          <video
            ref={video}
            muted
            playsInline
            loop
            preload="none"
            poster="/images/24-podiums-turn.webp"
            width={640}
            height={324}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label={
              pt ? 'Monoposto azul em rotação' : 'Rotating blue open-wheel car'
            }
            src="/images/24-podiums-turn.mp4"
          />
          <button
            type="button"
            onClick={() => {
              const el = video.current;
              if (!el) return;
              userPaused.current = !el.paused;
              if (el.paused) void el.play().catch(() => {});
              else el.pause();
            }}
            aria-label={
              playing
                ? pt
                  ? 'Pausar rotação'
                  : 'Pause rotation'
                : pt
                  ? 'Iniciar rotação'
                  : 'Start rotation'
            }
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}
