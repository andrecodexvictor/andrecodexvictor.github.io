# André Victor — Software Engineering, Applied AI & IT Governance Portfolio (2026)

Live Site: **[https://andrecodexvictor.github.io/](https://andrecodexvictor.github.io/)**

Personal engineering portfolio of **André Victor Andrade Oliveira Santos** — Full Stack & Applied AI Engineering Intern at **VittalWeb**, Information Systems finalist at **IFBA (Vitória da Conquista)**, and author of the **GEAR (Gestão, Execução, Agilidade e Risco)** operational framework and technical book (evolution of `GP-PME`).

---

## Portfolio design

On the first visit, Anime.js reveals André Victor’s name. Visitors who prefer reduced motion go directly to the portfolio. English is the default, with Portuguese available in the header. Hackathon projects and academic work have separate collections. The circuit follows eight career milestones. The personal essay lives at `/sobre/`. Readers can switch languages and themes in the header.

Add the URN and original iframe height from each LinkedIn embed to `achievementPosts` in `src/content/portfolio-highlights.ts`. Add credentials in `src/content/credentials.ts`. The carousels derive navigation from their collections. The active LinkedIn slide displays the full official embed with its original media. The Oracle medals link to their individual CertView records.

## Featured Case Studies (`/work/[slug]`)

| Code | Project | Focus & Stack |
| :--- | :--- | :--- |
| **P0** | **[GEAR Framework (GP-PME Evolution)](https://andrecodexvictor.github.io/work/gear/)** | 10-chapter technical book & TCC (IFBA) with **3 essential pillars** (*Governança Essencial*, *Execução Ágil*, *Segurança Crítica*) + **transversal optional AI** under human verification. |
| **P1** | **[Axiom Tech](https://github.com/andrecodexvictor/Axiom-Tech)** | Source-grounded corporate RAG assistant (`FastAPI`, `LangGraph`, `ChromaDB`, `React`) with explicit abstention (`grounded=false`), deployed on **Oracle Cloud (OCI)** behind Oracle API Gateway. |
| **P2** | **[NovaMente Atlas](https://github.com/Oracle-hackatom-g10-team-4/Nova-mente-Solution)** | Multi-agent study studio (`Next.js`, `NestJS`, `@invokta/core` Action Engines, `FastAPI`, `TypeSafe Jev`) built in the Oracle + Alura ONE G10 hackathon. |
| **P3** | **[Quality Engine](https://github.com/andrecodexvictor/Quality-engine)** | Invokta Action Engine over **MCP Streamable HTTP** (`:7420/mcp`) enforcing cognitive complexity ratchets (`SonarJS`) and Tarjan cycle detection, separated from the human-only `quality-admin` CLI. |
| **P4** | **[SimPay](https://simpay.tech/)** | Interactive fintech web experience (`Next.js 16`, `React 19`, `Motion`, `Anime.js`) featuring a PIX-to-Solana converter, POS terminal simulator, and merchant savings calculator. |
| **P5** | **[LaunchGuard](https://github.com/andrecodexvictor/Lauchguard)** | Predictive checkout release intelligence using **Confluent Kafka**, **Avro Schema Registry**, and **Apache Flink SQL** temporal joins with operator-approved rollback. |
| **P6** | **[Jev Gateway](https://github.com/andrecodexvictor/jev-gateway)** | Open-source contribution (upstream `vinilana/jev-gateway`) routing coding-agent tool selection (`jev-codex`, `jev-claude`) through **TypeSafe’s System One model Jev**. |

Additional verified archive projects include **[24 Podiums](https://github.com/andrecodexvictor/24Podiums)**, **[Script Kitty](https://github.com/andrecodexvictor/Script-kitty)**, **[ZenPR](https://github.com/andrecodexvictor/ZenPR)**, **[dotstack](https://github.com/andrecodexvictor/dotstack)**, **[Frame-sim](https://github.com/andrecodexvictor/Frame-sim)**, and **[Creator Kit Hub](https://github.com/andrecodexvictor/Creator-kit-Hub)**.

---

## Local Development & Verification

```bash
npm install
npm run lint
npm run build
```

Static export output is generated in `./out` for GitHub Pages deployment.
