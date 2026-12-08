import { ALL_PROJECTS } from '@/content/projects';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';
import Portfolio from '@/components/Portfolio';

export default function Home() {
  const archive = ALL_PROJECTS.filter(
    (p) => !['gear', 'frame-sim', 'novamente-atlas', 'simpay'].includes(p.slug),
  ).map(({ title, slug }) => ({ title, slug }));
  const { email, githubUrl, linkedinUrl, resumeEnUrl, resumePtUrl } =
    PORTFOLIO_CONFIG.personal;
  return (
    <Portfolio
      archive={archive}
      personal={{ email, githubUrl, linkedinUrl, resumeEnUrl, resumePtUrl }}
    />
  );
}
