export default function TerminalWindow({ title, children, className = '', innerClassName = '' }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-border bg-surface shadow-soft ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-dot-red" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-dot-yellow" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-dot-green" aria-hidden="true" />
        {title && (
          <span className="ml-2 font-mono text-xs text-text-muted">{title}</span>
        )}
      </div>
      <div className={innerClassName}>{children}</div>
    </div>
  )
}
