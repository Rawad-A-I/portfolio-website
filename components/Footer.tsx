const LINKS = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "Email", href: "mailto:rawad.s.abou.ibrahim@gmail.com" },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-12">
        <p className="font-sans text-[13px] text-gray-400">
          © 2026 Rawad Abou Ibrahim
        </p>
        <nav className="flex items-center gap-6">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="font-sans text-[13px] text-gold transition-colors hover:text-cream"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
