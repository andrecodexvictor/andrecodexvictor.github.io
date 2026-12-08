'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '@/config/i18n';

const milestones = [
  {
    date: ['2021–25', '2021–25'],
    title: ['WiseUp', 'WiseUp'],
    text: [
      'Antes do primeiro estágio em software, trabalhei com vendas consultivas e mentoria de equipe.',
      'Before my first software internship, I worked in consultative sales and mentored teammates.',
    ],
    point: [216, 299],
  },
  {
    date: ['2022', '2022'],
    title: ['IFBA', 'IFBA'],
    text: [
      'Comecei Sistemas de Informação em Vitória da Conquista. Mais tarde, representei os estudantes no diretório acadêmico.',
      'I started my Information Systems degree in Vitória da Conquista and later represented students on the student council.',
    ],
    point: [473, 298],
  },
  {
    date: ['Jun 2026', 'Jun 2026'],
    title: ['VittalWeb', 'VittalWeb'],
    text: [
      'Entrei como estagiário de desenvolvimento full stack e IA. Trabalhei nos agentes que atendem conversas em produção.',
      'I joined as a full-stack and AI intern, working on agents that handle live conversations.',
    ],
    point: [548, 250],
  },
  {
    date: ['Jul 2026', 'Jul 2026'],
    title: ['GEAR (GP-PME)', 'GEAR (GP-PME)'],
    text: [
      'Publiquei a primeira versão do trabalho sobre gestão de TI em pequenas empresas. GP-PME é o nome original do GEAR.',
      'I published my early work on IT management for small businesses. GP-PME is the original name of GEAR.',
    ],
    point: [625, 153],
    href: '/work/gear/',
  },
  {
    date: ['Set 2026', 'Sep 2026'],
    title: ['Oracle Cloud', 'Oracle Cloud'],
    text: [
      'Conquistei as certificações OCI Foundations Associate e OCI AI Foundations Associate. Usei a Oracle Cloud no Axiom para entregar respostas com fontes.',
      'I earned the OCI Foundations Associate and OCI AI Foundations Associate credentials. I used Oracle Cloud in Axiom to deliver answers backed by sources.',
    ],
    point: [477, 124],
    href: '#achievements',
  },
  {
    date: ['Out 2026', 'Oct 2026'],
    title: ['Livro GEAR', 'GEAR book'],
    text: [
      'Reuni a pesquisa do TCC em dez capítulos sobre o dia a dia de equipes pequenas de TI.',
      'I turned my undergraduate research into ten chapters about the day-to-day work of small IT teams.',
    ],
    point: [325, 119],
    href: '/work/gear/',
  },
  {
    date: ['Nov 2026', 'Nov 2026'],
    title: ['ASTRA', 'ASTRA'],
    text: [
      'Uma aventura no navegador em que crianças tomam decisões sobre água, energia e oxigênio em uma base lunar.',
      'A browser adventure in which children make decisions about water, power and oxygen on a lunar base.',
    ],
    point: [176, 89],
    href: 'https://github.com/andrecodexvictor/astra-junior-astronaut-mission-trainer',
  },
  {
    date: ['Dez 2026', 'Dec 2026'],
    title: ['ScriptKitty Live', 'ScriptKitty Live'],
    text: [
      'Uma demonstração de laboratório para o Hack Brasil. Ela mostra como uma mudança de permissão afeta o que um agente pode fazer.',
      'A lab demo for Hack Brasil that shows how changing a permission affects what an agent can do.',
    ],
    point: [87, 192],
    href: 'https://scriptkitty-live.vercel.app/',
  },
];
const circuit =
  'M216 299 L473 298 Q495 297 502 280 L511 261 Q516 250 529 251 L548 250 Q563 248 565 229 L568 202 Q570 187 585 180 L616 168 Q629 163 625 153 L616 105 Q614 90 597 96 L506 126 Q489 132 477 124 L449 103 Q440 97 430 104 L407 128 Q397 139 386 134 L343 116 Q333 111 325 119 L307 137 Q298 145 287 132 L247 76 Q239 64 222 70 L176 89 L113 120 Q97 127 103 141 L115 159 Q120 168 107 177 L87 192 Q74 203 90 215 L157 253 Q168 260 170 274 Q175 299 197 299 Z';

export default function MyJourney({ lang }: { lang: Language }) {
  const [active, setActive] = useState(milestones.length - 1);
  const pt = lang === 'pt';
  const i = pt ? 0 : 1;

  const current = milestones[active];
  return (
    <section id="journey" className="journey-section">
      <div className="frame">
        <h2>
          {pt ? 'Trajetória' : 'Journey'}
          <span className="blue">.</span>
        </h2>
        <div className="journey-layout">
          <figure className="circuit-figure">
            <svg
              className="circuit-map"
              viewBox="30 25 650 325"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="survey-grid"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M20 0H0V20"
                    stroke="#adb9c7"
                    strokeOpacity=".16"
                    strokeWidth=".7"
                  />
                </pattern>
                <pattern
                  id="finish-flag"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="6" height="6" fill="#101216" />
                  <path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#fff" />
                </pattern>
              </defs>
              <rect
                x="30"
                y="25"
                width="650"
                height="325"
                fill="url(#survey-grid)"
              />
              <path
                d="M200 297l34 -18h180l41 18"
                stroke="#79818b"
                strokeWidth="3"
              />
              <path
                d="M236 271h175"
                stroke="#75818e"
                strokeWidth="7"
                strokeDasharray="3 3"
              />
              <path
                d={circuit}
                stroke="#77818d"
                strokeWidth="12"
                strokeLinejoin="round"
              />
              <path d={circuit} stroke="#2e353d" strokeWidth="8" />
              <path
                d={circuit}
                stroke="#a5afbf"
                strokeWidth="1"
                strokeDasharray="6 7"
              />
              <path
                d="M501 278l7-17q7-15 22-15l17-1M611 103q0-14-13-11l-38 13M240 66q-6-4-17 0l-33 14M91 217l31 17"
                stroke="#ff7346"
                strokeWidth="3.5"
                strokeDasharray="5 4"
              />
              <rect
                x="292"
                y="291"
                width="12"
                height="15"
                fill="url(#finish-flag)"
              />
              {milestones.map(({ point }, index) => (
                <g key={index}>
                  {active === index && (
                    <circle
                      cx={point[0]}
                      cy={point[1]}
                      r="16"
                      fill="#ff6744"
                      opacity=".2"
                    />
                  )}
                  <circle
                    cx={point[0]}
                    cy={point[1]}
                    r={active === index ? 9 : 5}
                    fill={active === index ? '#ff784c' : '#d8dfe6'}
                    stroke="#101317"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
            <figcaption aria-live="polite">
              <span>{current.date[i]}</span>
              <strong>{current.title[i]}</strong>
            </figcaption>
          </figure>
          <div className="milestones">
            {milestones.map((m, index) => (
              <button
                type="button"
                key={m.title[0]}
                aria-expanded={active === index}
                aria-controls={'milestone-' + index}
                onClick={() => setActive(index)}
              >
                <span>{m.date[i]}</span>
                <strong>{m.title[i]}</strong>
                <span aria-hidden="true">{active === index ? '●' : '○'}</span>
              </button>
            ))}
            {milestones.map((m, index) => (
              <div
                key={m.title[0]}
                id={'milestone-' + index}
                hidden={active !== index}
                className="milestone-detail"
              >
                <p>{m.text[i]}</p>
                {m.href && (
                  <a href={m.href}>
                    {m.href.includes('github.com')
                      ? pt
                        ? 'Ver repositório'
                        : 'View repository'
                      : m.href === '#achievements'
                        ? pt
                          ? 'Ver certificações'
                          : 'View certifications'
                        : m.href.startsWith('https:')
                          ? pt
                            ? 'Abrir projeto'
                            : 'Open project'
                          : pt
                            ? 'Ler o estudo'
                            : 'Read the study'}{' '}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
