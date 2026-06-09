const allLinks = [
  { label: 'about',       href: '#about' },
  { label: 'work',        href: '#work' },
  { label: 'play',        href: '#play',        mobileHide: true },
  { label: 'credentials', href: '#credentials', mobileHide: true },
  { label: 'contact',     href: '#contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6 md:px-8">
        <a
          href="#hero"
          className="font-mono text-sm font-semibold text-accent-strong transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          tiger@portfolio
        </a>

        <nav aria-label="Site sections">
          <ul className="flex items-center gap-4 md:gap-7">
            {allLinks.map(({ label, href, mobileHide }) => (
              <li key={label} className={mobileHide ? 'hidden md:list-item' : ''}>
                <a
                  href={href}
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
