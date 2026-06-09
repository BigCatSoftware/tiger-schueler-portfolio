import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import GithubMark from './icons/GithubMark'
import TerminalWindow from './TerminalWindow'

const projects = [
  {
    id: 'bnb-etl',
    orgTag: 'BNBUILDERS',
    title: 'ETL Pipeline Platform',
    summary: 'Production data infrastructure replacing a third-party SaaS sync tool.',
    tags: ['C#', '.NET 10', 'ASP.NET Core MVC', 'T-SQL', 'Azure SQL', 'Oracle'],
    description:
      'A .NET 10 ETL platform I built from scratch that moves hundreds of millions of rows a day from Oracle ERP into Azure SQL. ASP.NET Core MVC operator console for monitoring runs and queueing reruns.',
    repoUrl: null,
    lines: [
      '$ etl run --env prod',
      '  src   oracle-erp',
      '  dest  azure-sql',
      '  rows  847M / day',
      '  status  running',
    ],
  },
  {
    id: 'sha3',
    title: 'SHA3-SHAKE Cryptographic Library',
    summary: 'FIPS 202 compliant SHA-3 and SHAKE implementation in Java.',
    tags: ['Java', 'Cryptography', 'FIPS 202', 'SHA-3 / SHAKE'],
    description:
      'SHA-3 and SHAKE implementation conforming to FIPS 202, with an optimized Keccak-f[1600] permutation. CLI for file hashing and MAC generation, validated against the full NIST test vector suite.',
    repoUrl: 'https://github.com/BigCatSoftware/sha3-shake-library',
    lines: [
      '$ sha3 --verify',
      '  algo  SHAKE-256',
      '  fips  202 ✓',
      '  nist  vectors pass',
      '  mac   generation ok',
    ],
  },
  {
    id: 'jminus',
    title: 'j-- Compiler Extensions',
    summary: 'Java-subset compiler extended across scanner, parser, and AST.',
    tags: ['Java', 'Compiler Design', 'AST', 'Parsing'],
    description:
      'Extensions to a Java-subset compiler: scanner support for multi-line comments and numeric literals, additional grammar rules in the parser, and new AST nodes for conditionals, loops, and exception handling.',
    repoUrl: 'https://github.com/BigCatSoftware/j--',
    lines: [
      '$ jc compile Main.j--',
      '  scan    ok',
      '  parse   ok',
      '  ast     ok',
      '  output  Main.class',
    ],
  },
  {
    id: 'dungeon',
    title: 'Procedural Dungeon Generation',
    summary: 'LibGDX dungeon crawler with BSP-generated levels.',
    tags: ['Java', 'LibGDX', 'BSP Algorithm', 'Procedural Generation'],
    description:
      'A LibGDX dungeon crawler with procedurally generated levels. A Binary Space Partitioning tree recursively subdivides a 50x50 grid into rectangular leaves; each leaf becomes a room, and doors are placed where adjacent rooms share a wall.',
    repoUrl: 'https://github.com/BigCatSoftware/Dungeon-Adventure',
    lines: [
      '$ dungeon --gen --seed 42',
      '  bsp    depth 6',
      '  rooms  21 placed',
      '  doors  18 linked',
      '  ready',
    ],
  },
]

function ProjectTerminal({ lines }) {
  return (
    <div className="flex h-full flex-col justify-center gap-0.5 font-mono text-[11px] leading-5">
      {lines.map((line, i) => (
        <p
          key={i}
          className={
            line.startsWith('$')
              ? 'font-semibold text-accent'
              : 'text-text-muted'
          }
        >
          {line}
        </p>
      ))}
    </div>
  )
}

function ProjectRow({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group grid items-start gap-8 md:grid-cols-[30%_1fr] md:gap-12"
    >
      <div className="w-32 max-w-full sm:w-40 md:w-auto">
        <TerminalWindow
          title={project.id}
          innerClassName="aspect-square p-4 md:p-5"
          className="transition-[border-color,box-shadow] duration-200 group-hover:border-accent group-hover:shadow-accent-glow"
        >
          <ProjectTerminal lines={project.lines} />
        </TerminalWindow>
      </div>

      <div className="space-y-4">
        {project.orgTag && (
          <span className="inline-block rounded bg-accent-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
            {project.orgTag}
          </span>
        )}

        <h3 className="font-display text-3xl font-semibold leading-[1.2] tracking-normal text-text-heading md:text-4xl">
          {project.title}
        </h3>

        <p className="text-lg text-text-muted">{project.summary}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-text-muted ring-1 ring-border"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="font-sans leading-[1.7]">{project.description}</p>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 pt-1 font-mono text-sm text-accent-strong transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <GithubMark size={16} />
            <span className="font-medium">View source</span>
            <ArrowRight
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform group-hover/link:translate-x-1"
            />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function FeaturedWork() {
  return (
    <section id="work" className="bg-bg text-text py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 space-y-3"
        >
          <p className="font-mono text-sm font-medium uppercase tracking-[0.22em] text-text-muted">
            SELECTED
          </p>
          <h2 className="font-display font-semibold leading-[1.2] tracking-normal text-text-heading text-[clamp(2.5rem,4vw,3.75rem)]">
            <span className="text-accent" aria-hidden="true">$ </span>
            Featured Work
          </h2>
        </motion.div>

        <div className="space-y-20">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
