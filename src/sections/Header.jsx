import { useState } from "react";
import { profile } from "../data/content";
import ThemeToggle from "../components/ThemeToggle";

const links = [
  ["Projects", "#projects"],
  ["Certifications", "#certs"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="text-[17px] font-bold text-ink no-underline hover:text-ink">
          {profile.shortName}
        </a>

        <nav aria-label="Main" className="hidden gap-6 md:flex">
          {links.map(([label, href]) => (
            <a key={href} className="navlink" href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a href={profile.resume} download className="btn btn-primary hidden min-h-10 sm:inline-flex">
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-[10px] border border-line bg-card text-accent md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line px-4 pb-4 pt-2 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} className="navlink block py-2.5" href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={profile.resume} download className="btn btn-primary mt-2 w-full">
            Download resume
          </a>
        </nav>
      )}
    </header>
  );
}
