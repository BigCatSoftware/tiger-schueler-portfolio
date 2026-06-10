import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import GithubMark from './icons/GithubMark'

const projects = [
  {
    id: 'bnb-etl',
    orgTag: 'BNBUILDERS',
    title: 'ETL Pipeline Platform',
    cmd: '$ etl run --env prod',
    summary: 'Production data infrastructure replacing a third-party SaaS sync tool.',
    tags: ['C#', '.NET 10', 'ASP.NET Core MVC', 'T-SQL', 'Azure SQL', 'Oracle'],
    description:
      'A .NET 10 ETL platform I built from scratch that moves hundreds of millions of rows a day from Oracle ERP into Azure SQL. ASP.NET Core MVC operator console for monitoring runs and queueing reruns.',
    repoUrl: null,
  },
  {
    id: 'sha3',
    title: 'SHA3-SHAKE Cryptographic Library',
    cmd: '$ sha3 --verify',
    summary: 'FIPS 202 compliant SHA-3 and SHAKE implementation in Java.',
    tags: ['Java', 'Cryptography', 'FIPS 202', 'SHA-3 / SHAKE'],
    description:
      'SHA-3 and SHAKE implementation conforming to FIPS 202, with an optimized Keccak-f[1600] permutation. CLI for file hashing and MAC generation, validated against the full NIST test vector suite.',
    repoUrl: 'https://github.com/BigCatSoftware/sha3-shake-library',
  },
  {
    id: 'jminus',
    title: 'j-- Compiler Extensions',
    cmd: '$ jc compile Main.j--',
    summary: 'Java-subset compiler extended across scanner, parser, and AST.',
    tags: ['Java', 'Compiler Design', 'AST', 'Parsing'],
    description:
      'Extensions to a Java-subset compiler: scanner support for multi-line comments and numeric literals, additional grammar rules in the parser, and new AST nodes for conditionals, loops, and exception handling.',
    repoUrl: 'https://github.com/BigCatSoftware/j--',
  },
  {
    id: 'dungeon',
    title: 'Procedural Dungeon Generation',
    cmd: '$ dungeon --gen --seed 42',
    summary: 'LibGDX dungeon crawler with BSP-generated levels.',
    tags: ['Java', 'LibGDX', 'BSP Algorithm', 'Procedural Generation'],
    description:
      'A LibGDX dungeon crawler with procedurally generated levels. A Binary Space Partitioning tree recursively subdivides a 50x50 grid into rectangular leaves; each leaf becomes a room, and doors are placed where adjacent rooms share a wall.',
    repoUrl: 'https://github.com/BigCatSoftware/Dungeon-Adventure',
  },
]

// Compact inline terminal chip: colored dots + single command line
function CommandChip({ cmd }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-1.5 transition-colors duration-200 group-hover:border-accent">
      <span className="flex items-center gap-1" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-dot-red" />
        <span className="h-1.5 w-1.5 rounded-full bg-dot-yellow" />
        <span className="h-1.5 w-1.5 rounded-full bg-dot-green" />
      </span>
      <code className="font-mono text-xs font-semibold text-accent">{cmd}</code>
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
      className="group"
    >
      {project.orgTag && (
        <span className="mb-3 inline-block rounded bg-accent-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
          {project.orgTag}
        </span>
      )}

      {/* Command chip + title: side-by-side flex row, vertically centered */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <CommandChip cmd={project.cmd} />
        <h3 className="font-display text-[clamp(1.5rem,2.5vw,2.75rem)] font-semibold leading-[1.2] tracking-normal text-text-heading">
          {project.title}
        </h3>
      </div>

      <p className="mt-4 text-lg text-text-muted">{project.summary}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-text-muted ring-1 ring-border"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-4 font-sans leading-[1.7]">{project.description}</p>

      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-5 inline-flex items-center gap-2 font-mono text-sm text-accent-strong transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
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
    </motion.article>
  )
}

export default function FeaturedWork() {
  return (
    <section id="work" className="bg-bg text-text pt-24 pb-10 md:py-28">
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
          <h2 className="font-display font-semibold leading-[1.2] tracking-normal text-text-heading text-[clamp(1.5rem,6vw,3.75rem)] whitespace-nowrap">
            <span className="text-accent" aria-hidden="true">$ </span>
            Featured Work
          </h2>
        </motion.div>

        <div className="divide-y divide-border">
          {projects.map((project, i) => (
            <div key={project.id} className={i === 0 ? 'pb-16' : 'py-16'}>
              <ProjectRow project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
