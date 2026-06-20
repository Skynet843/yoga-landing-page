const links = [
  { label: "About", href: "#about" },
  { label: "Sessions", href: "#services" },
  { label: "Credentials", href: "#credentials" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
              <path
                d="M12 21c5 0 9-2.8 9-6.2 0-1.2-.9-2.1-2-2.1-1.6 0-2.7 1.3-3.4 2.6.9-2.3 1.1-5 .2-7.6C15.2 5.4 13.7 3.6 12 2c-1.7 1.6-3.2 3.4-3.8 5.7-.9 2.6-.7 5.3.2 7.6-.7-1.3-1.8-2.6-3.4-2.6-1.1 0-2 .9-2 2.1C3 18.2 7 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <p className="font-serif text-lg font-semibold leading-none text-foreground">Light Up Yoga</p>
            <p className="text-xs text-muted-foreground">lightupyoga.in</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Light Up Yoga. Made with calm.
        </p>
      </div>
    </footer>
  )
}
