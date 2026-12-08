'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from 'lucide-react';
import SiteHeader from './SiteHeader';
import MyJourney from './MyJourney';
import Achievements from './Achievements';
import GameInvite from './GameInvite';
import type { PORTFOLIO_CONFIG } from '@/config/portfolio';
import NameIntro from './NameIntro';
import TechStackCarousel from './TechStackCarousel';
import { hackathonProjects } from '@/content/portfolio-highlights';
import { useStoredLang } from '@/utils/security';

interface PortfolioProps {
  archive: { title: string; slug: string }[];
  personal: Pick<
    typeof PORTFOLIO_CONFIG.personal,
    'email' | 'githubUrl' | 'linkedinUrl' | 'resumeEnUrl' | 'resumePtUrl'
  >;
}

export default function Portfolio({ archive, personal }: PortfolioProps) {
  const [lang] = useStoredLang();
  const pt = lang === 'pt';
  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#profile">
        {pt ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>
      <NameIntro />
      <SiteHeader home />
      <main id="main-content">
        <section className="frame identity" id="profile" aria-labelledby="name">
          <div className="identity-top">
            <span>{pt ? 'Portfólio de engenharia' : 'Engineering portfolio'}</span>
            <span>{pt ? 'Vitória da Conquista, BA' : 'Vitória da Conquista, Brazil'}</span>
          </div>
          <h1 id="name">André <em>Victor</em><span aria-hidden="true">.</span></h1>
          <div className="identity-notes">
            <div>
              <h2>Full Stack Developer<br />&amp; Applied AI Engineer</h2>
              <p className="role-detail">
                Forward Deployed Engineering · AI Harness Engineering<br />
                {pt ? 'Sistemas de Informação no IFBA, último semestre.' : 'Information Systems at IFBA, final semester.'}
              </p>
            </div>
            <div>
              <p>
                {pt
                  ? 'Transformo problemas complexos em software que outras pessoas conseguem usar, manter e ampliar. Para isso, deixo as decisões registradas e os fluxos principais cobertos por testes.'
                  : 'I turn complex problems into clear, useful software that others can maintain and build on. I document the decisions behind it and write tests for the workflows people rely on.'}
              </p>
              <div className="identity-actions">
                <a className="text-link" href="#work">
                  {pt ? 'Ver projetos' : 'View projects'} <ArrowDown size={15} aria-hidden="true" />
                </a>
                <a className="text-link" href={pt ? personal.resumePtUrl : personal.resumeEnUrl}>
                  {pt ? 'Currículo' : 'Résumé'} (PDF) <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="work-area" id="work">
          <div className="section frame">
            <div className="section-heading">
              <h2>{pt ? 'Projetos de hackathon' : 'Hackathon projects'}</h2>
              <ArrowDown aria-hidden="true" />
            </div>
            <div className="hack-grid">
              {hackathonProjects.map((project) => (
                <article className="hack-project" key={project.key}>
                  <Link href={project.href} className="project-link">
                    <div
                      className={'project-art ' + project.key}
                      aria-hidden="true"
                    >
                      {project.key === 'atlas' && (
                        <>
                          <div className="atlas-brand">
                            <Image
                              alt=""
                              src="/images/projects/atlas-mark.svg"
                              width={42}
                              height={42}
                            />
                            atlas
                          </div>
                          <Image
                            className="atlas-ui"
                            src="/images/projects/atlas-trails.webp"
                            width={740}
                            height={416}
                            alt=""
                          />
                        </>
                      )}
                      {project.key === 'simpay' && (
                        <div className="payment-card">
                          <span>SimPay</span>
                          <div className="chip" />
                          <i>PIX / Solana</i>
                        </div>
                      )}
                      {project.key === 'kitty' && (
                        <Image
                          src="/images/projects/patchcat.webp"
                          width={340}
                          height={340}
                          alt=""
                        />
                      )}
                    </div>
                    <p className="project-event">{project.event}</p>
                    <div className="project-title">
                      <h3>{project.title}</h3>
                      <ArrowUpRight size={19} />
                    </div>
                  </Link>
                  <p className="project-description">
                    {project.description[lang]}
                  </p>
                  {project.key === 'simpay' && (
                    <Link className="study-link" href="/work/simpay/">
                      {pt ? 'Estudo de caso' : 'Case study'}{' '}
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
            <details className="archive">
              <summary>
                {pt ? 'Outros projetos' : 'More projects'}
                <Plus size={18} />
              </summary>
              <ul>
                {archive.map(({ slug, title }) => (
                  <li key={slug}>
                    <Link href={'/work/' + slug + '/'}>
                      {title}
                      <ArrowUpRight size={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>
        <section className="section frame" id="research">
          <h2>{pt ? 'Produção acadêmica' : 'Academic work'}</h2>
          <div className="research-grid">
            <Link href="/work/gear/" className="research gear">
              <div className="gear-jacket">
                <Image
                  src="/images/projects/gear-edition.webp"
                  width={850}
                  height={1202}
                  alt={pt
                    ? 'Capa do GEAR com os planos de estratégia, execução e risco atravessados pela faixa de IA'
                    : 'GEAR book cover showing strategy, execution and risk crossed by the AI layer'}
                />
              </div>
              <div>
                <span className="project-event">{pt ? 'TCC · IFBA' : 'Undergraduate thesis · IFBA'}</span>
                <h3>
                  GEAR / GP-PME <ArrowUpRight size={17} />
                </h3>
                <p>
                  {pt
                    ? 'O guia organiza decisões, prioridades e riscos para equipes pequenas de TI.'
                    : 'A field guide to decisions, priorities and risk in small IT teams.'}
                </p>
              </div>
            </Link>
            <Link href="/work/frame-sim/" className="research framesim">
              <div className="research-art frame-cover" aria-hidden="true">
                <b>FrameSIM</b>
                <Image
                  src="/images/projects/framesim-diagram.webp"
                  alt=""
                  width={720}
                  height={720}
                />
              </div>
              <div>
                <span className="project-event">
                  {pt
                    ? 'Simulação organizacional'
                    : 'Organizational simulation'}
                </span>
                <h3>
                  FrameSIM <ArrowUpRight size={17} />
                </h3>
                <p>
                  {pt
                    ? 'O simulador compara decisões de gestão e seus efeitos sobre equipes sintéticas, custos e retorno financeiro.'
                    : 'The simulator compares management decisions and their impact on synthetic teams, costs and financial returns.'}
                </p>
              </div>
            </Link>
          </div>
        </section>
        <TechStackCarousel lang={lang} />
        <MyJourney lang={lang} />
        <Achievements lang={lang} />
        <section className="section frame ownership" id="about">
          <p className="accent-label">
            {pt ? 'Artigo pessoal' : 'Personal essay'}
          </p>
          <div>
            <h2>
              {pt ? 'Quem mantém o sistema depois?' : 'Who maintains it next?'}
            </h2>
            <Link className="text-link" href="/sobre/">
              {pt ? 'Ler o artigo' : 'Read the essay'} <ArrowRight size={17} />
            </Link>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="frame contact-inner">
            <h2>{pt ? 'Vamos conversar?' : 'Get in touch.'}</h2>
            <a className="email" href={'mailto:' + personal.email}>
              {personal.email} <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <GameInvite pt={pt} />
      </main>
      <footer className="frame site-foot">
        <span>© 2026 André Victor</span>
        <div>
          <a href={personal.githubUrl}>
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={personal.linkedinUrl}>
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </div>
  );
}
