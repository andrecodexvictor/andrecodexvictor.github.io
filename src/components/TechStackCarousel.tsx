'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TechIcon } from '@/components/TechIcons';
import styles from './TechStackCarousel.module.css';

export type TechCategory = 'languages' | 'frontend' | 'backend' | 'ai-data' | 'infra';

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  icon: string;
  badge?: string;
  experience: {
    en: string;
    pt: string;
  };
}

export const CURATED_TECH_STACK: TechItem[] = [
  // Row 1 - Languages
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    icon: 'typescript',
    experience: {
      en: 'Strict typing, AST analysis & production safety',
      pt: 'Tipagem estrita, análise AST e segurança em produção',
    },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    icon: 'javascript',
    experience: {
      en: 'ESNext standards, event loop & DOM/V8 optimization',
      pt: 'Padrões ESNext, event loop e otimização no V8',
    },
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    icon: 'python',
    experience: {
      en: 'AsyncIO, data pipelines & agent architectures',
      pt: 'AsyncIO, pipelines de dados e arquitetura de agentes',
    },
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'languages',
    icon: 'kotlin',
    experience: {
      en: 'Coroutines, null safety & multiplatform backends',
      pt: 'Coroutines, null safety e backends multiplataforma',
    },
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'languages',
    icon: 'rust',
    experience: {
      en: 'Memory safety, zero-cost abstractions & high-perf CLI',
      pt: 'Segurança de memória, abstrações de custo zero e CLIs de alta performance',
    },
  },

  // Row 2 - Frontend & Frameworks
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    icon: 'react',
    experience: {
      en: 'Server components, hooks & reactive interfaces',
      pt: 'Server components, hooks e interfaces reativas',
    },
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    icon: 'nextjs',
    experience: {
      en: 'App Router, SSG static exports & edge optimization',
      pt: 'App Router, exportação estática SSG e edge optimization',
    },
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    icon: 'vue',
    experience: {
      en: 'Composition API, Pinia state & reactive component trees',
      pt: 'Composition API, estado Pinia e árvores reativas de componentes',
    },
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    icon: 'angular',
    experience: {
      en: 'Enterprise SPAs, RxJS signals & modular dependency injection',
      pt: 'SPAs corporativas, sinais RxJS e injeção modular de dependências',
    },
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'frontend',
    icon: 'vite',
    experience: {
      en: 'Lightning-fast HMR, Rollup bundling & modern tooling',
      pt: 'HMR ultrarrápido, bundling Rollup e ferramental moderno',
    },
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: 'tailwindcss',
    experience: {
      en: 'Design tokens, dark/light themes & fluid layouts',
      pt: 'Tokens de design, temas dark/light e layouts fluidos',
    },
  },

  // Row 3 - Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    icon: 'nodejs',
    experience: {
      en: 'Microservices, CLI tooling & high-efficiency runtimes',
      pt: 'Microsserviços, tooling CLI e runtimes de alta eficiência',
    },
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    icon: 'fastapi',
    badge: 'APIs',
    experience: {
      en: 'High-throughput async APIs & Pydantic validation',
      pt: 'APIs assíncronas de alta vazão e validação Pydantic',
    },
  },
  {
    id: 'django',
    name: 'Django',
    category: 'backend',
    icon: 'django',
    experience: {
      en: 'Robust ORM, REST framework & scalable Python backends',
      pt: 'ORM robusto, REST framework e backends Python escaláveis',
    },
  },
  {
    id: 'spring',
    name: 'Spring',
    category: 'backend',
    icon: 'spring',
    experience: {
      en: 'Spring Boot microservices, dependency injection & security',
      pt: 'Microsserviços Spring Boot, injeção de dependências e segurança',
    },
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'backend',
    icon: 'laravel',
    experience: {
      en: 'Eloquent ORM, robust routing & developer ergonomics',
      pt: 'Eloquent ORM, roteamento robusto e ergonomia de desenvolvimento',
    },
  },

  // Row 4 - AI, Agents, Models & Pipelines
  {
    id: 'llms',
    name: 'LLMs',
    category: 'ai-data',
    icon: 'llms',
    experience: {
      en: 'Prompt engineering, model alignment & structured output validation',
      pt: 'Engenharia de prompts, alinhamento de modelos e saída estruturada',
    },
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'ai-data',
    icon: 'langchain',
    experience: {
      en: 'Chain orchestration, memory stores & multi-model abstraction',
      pt: 'Orquestração de cadeias, stores de memória e abstração multi-modelo',
    },
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'ai-data',
    icon: 'langgraph',
    experience: {
      en: 'Cyclic state machines & autonomous agent flows',
      pt: 'Máquinas de estado cíclicas e fluxos agênticos autônomos',
    },
  },
  {
    id: 'crewai',
    name: 'CrewAI',
    category: 'ai-data',
    icon: 'crewai',
    experience: {
      en: 'Role-playing multi-agent swarms & collaborative task delegation',
      pt: 'Enxames de agentes por papéis e delegação colaborativa de tarefas',
    },
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'ai-data',
    icon: 'n8n',
    experience: {
      en: 'Workflow automation, webhook triggers & integration nodes',
      pt: 'Automação de workflows, gatilhos de webhooks e nós de integração',
    },
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'ai-data',
    icon: 'rag',
    badge: 'Doc QA & KB',
    experience: {
      en: 'Semantic document search, chunking & grounded QA pipelines',
      pt: 'Busca semântica de documentos, chunking e pipelines de QA fundamentadas',
    },
  },
  {
    id: 'scikit-tensorflow',
    name: 'Machine Learning',
    category: 'ai-data',
    icon: 'scikit-tensorflow',
    badge: 'Scikit Learn & TF',
    experience: {
      en: 'Predictive models, classification, regression & model training',
      pt: 'Modelos preditivos, classificação, regressão e treinamento de redes',
    },
  },
  {
    id: 'neural-networks',
    name: 'Neural Networks',
    category: 'ai-data',
    icon: 'neural-networks',
    badge: 'Custom Specs',
    experience: {
      en: 'Custom architectural specs, deep layers & tensor computations',
      pt: 'Especificações de arquiteturas personalizadas, camadas profundas e tensores',
    },
  },

  // Row 5 - Databases & Data Wrangling
  {
    id: 'chromadb',
    name: 'ChromaDB',
    category: 'ai-data',
    icon: 'chromadb',
    badge: 'Vector DB',
    experience: {
      en: 'Vector embeddings, cosine similarity & hybrid search',
      pt: 'Embeddings vetoriais, similaridade por cosseno e busca híbrida',
    },
  },
  {
    id: 'pinecone',
    name: 'Pinecone',
    category: 'ai-data',
    icon: 'pinecone',
    badge: 'Vector DB',
    experience: {
      en: 'Managed cloud vector indexing, low latency & namespace filtering',
      pt: 'Indexação vetorial em nuvem gerenciada, baixa latência e filtros por namespace',
    },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'ai-data',
    icon: 'postgresql',
    experience: {
      en: 'Relational design, indexing & pgvector retrieval',
      pt: 'Modelagem relacional, indexação e busca vetorial pgvector',
    },
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'ai-data',
    icon: 'mysql',
    experience: {
      en: 'ACID compliance, relational queries & schema optimization',
      pt: 'Conformidade ACID, consultas relacionais e otimização de esquemas',
    },
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'ai-data',
    icon: 'mongodb',
    experience: {
      en: 'Document-oriented storage, flexible schemas & aggregation pipelines',
      pt: 'Armazenamento orientado a documentos, esquemas flexíveis e pipelines de agregação',
    },
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'ai-data',
    icon: 'prisma',
    experience: {
      en: 'Type-safe database client, schema migrations & relations',
      pt: 'Cliente de banco tipado, migrações de esquema e relações consistentes',
    },
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'ai-data',
    icon: 'pandas',
    experience: {
      en: 'Dataframe wrangling, feature engineering & exploratory analysis',
      pt: 'Manipulação de dataframes, feature engineering e análise exploratória',
    },
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    category: 'ai-data',
    icon: 'kafka',
    experience: {
      en: 'Event streaming, topic partitions & pub/sub topologies',
      pt: 'Streaming de eventos, partições e topologias pub/sub',
    },
  },

  // Row 6 - Cloud & Infra
  {
    id: 'docker',
    name: 'Docker',
    category: 'infra',
    icon: 'docker',
    experience: {
      en: 'Multi-stage builds, container isolation & compose setups',
      pt: 'Multi-stage builds, isolamento de containers e compose',
    },
  },
  {
    id: 'oracle',
    name: 'Oracle Cloud (OCI)',
    category: 'infra',
    icon: 'oracle',
    experience: {
      en: 'OCI AI Foundations certified & resilient architectures',
      pt: 'Certificado OCI AI Foundations e arquiteturas resilientes',
    },
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'infra',
    icon: 'vercel',
    experience: {
      en: 'Static hosting, edge deployment & CI/CD preview workflows',
      pt: 'Deploy estático, edge computing e pipelines de preview',
    },
  },
];

type TechFilter = 'all' | TechCategory;

const FILTERS: ReadonlyArray<{ id: TechFilter; en: string; pt: string }> = [
  { id: 'all', en: 'All', pt: 'Todas' },
  { id: 'languages', en: 'Languages', pt: 'Linguagens' },
  { id: 'frontend', en: 'Frontend', pt: 'Frontend' },
  { id: 'backend', en: 'Backend', pt: 'Backend' },
  { id: 'ai-data', en: 'AI & data', pt: 'IA e dados' },
  { id: 'infra', en: 'Cloud & infrastructure', pt: 'Cloud e infraestrutura' },
];

export interface TechStackCarouselProps {
  lang: 'en' | 'pt';
}

export default function TechStackCarousel({ lang }: TechStackCarouselProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<TechFilter>('all');
  const [bounds, setBounds] = useState({ hasPrevious: false, hasNext: true });
  const visibleStack = CURATED_TECH_STACK.filter(
    (tech) => filter === 'all' || tech.category === filter,
  );
  const pt = lang === 'pt';

  const updateBounds = useCallback((rail: HTMLUListElement) => {
    const { scrollLeft, scrollWidth, clientWidth } = rail;
    const hasPrevious = scrollLeft > 1;
    const hasNext = scrollLeft < scrollWidth - clientWidth - 1;
    setBounds((current) =>
      current.hasPrevious === hasPrevious && current.hasNext === hasNext
        ? current
        : { hasPrevious, hasNext },
    );
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => updateBounds(rail));
    observer.observe(rail);
    return () => observer.disconnect();
  }, [filter, updateBounds]);

  function move(direction: -1 | 1) {
    const rail = railRef.current;
    const canMove = direction === -1 ? bounds.hasPrevious : bounds.hasNext;
    if (!rail || !canMove) return;
    rail.scrollBy({ left: rail.clientWidth * 0.8 * direction });
  }

  function handleKeys(event: KeyboardEvent<HTMLUListElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const rail = event.currentTarget;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowRight': {
        const first = rail.firstElementChild;
        const second = first?.nextElementSibling;
        if (!first || !second) return;
        const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
        event.preventDefault();
        rail.scrollBy({
          left: event.key === 'ArrowLeft' ? -step : step,
          behavior: 'instant',
        });
        break;
      }
      case 'Home':
      case 'End':
        event.preventDefault();
        rail.scrollTo({
          left: event.key === 'Home' ? 0 : rail.scrollWidth,
          behavior: 'instant',
        });
        break;
    }
  }

  return (
    <section className="section frame" id="stack" aria-labelledby="stack-heading">
      <h2 id="stack-heading">{pt ? 'Stack de tecnologia' : 'Tech stack'}</h2>
      <div className={styles.toolbar}>
        <div
          className={styles.filters}
          role="group"
          aria-label={pt ? 'Filtrar por área' : 'Filter by area'}
        >
          {FILTERS.map(({ id, en, pt: label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              aria-controls="stack-rail"
              onClick={() => setFilter(id)}
            >
              {pt ? label : en}
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <span role="status">
            {visibleStack.length} {pt ? 'tecnologias' : 'technologies'}
          </span>
          <button
            type="button"
            aria-label={pt ? 'Tecnologias anteriores' : 'Previous technologies'}
            aria-controls="stack-rail"
            aria-disabled={!bounds.hasPrevious}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={pt ? 'Próximas tecnologias' : 'Next technologies'}
            aria-controls="stack-rail"
            aria-disabled={!bounds.hasNext}
            onClick={() => move(1)}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        className={styles.rail}
        id="stack-rail"
        key={filter}
        ref={railRef}
        role="list"
        aria-label={pt ? 'Carrossel de tecnologias' : 'Technology carousel'}
        tabIndex={0}
        onScroll={(event) => updateBounds(event.currentTarget)}
        onKeyDown={handleKeys}
      >
        {visibleStack.map((tech) => (
          <li className={styles.card} key={tech.id}>
            <TechIcon id={tech.icon} size={32} aria-hidden="true" />
            <h3>{tech.name}</h3>
            <p>{tech.experience[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
