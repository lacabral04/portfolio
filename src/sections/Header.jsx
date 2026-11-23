import { profile } from "../data/content";
import { Download } from "../components/Icons";
import { Sticker } from "../components/Kit";
import ThemeToggle from "../components/ThemeToggle";

// [label, link, shorter label for phones]
const links = [
  ["Work", "#work"],
  ["Learning", "#learning"],
  ["Skills", "#skills"],
  ["Certificates", "#certs", "Certs"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 py-6">
      <Sticker
        as="a"
        href="#top"
        rotate={-6}
        lift
        aria-label={`${profile.name}, back to top`}
        className="stk inline-flex size-[54px] items-center justify-center rounded-2xl bg-sun font-display text-[22px] font-bold text-on-sticker no-underline"
      >
        {profile.initials}
      </Sticker>
      <nav aria-label="Main" className="order-3 flex w-full flex-wrap gap-x-4 gap-y-1 text-[15px] sm:order-none sm:w-auto sm:gap-x-6">
        {links.map(([label, href, short]) => (
          <a key={href} className="navlink" href={href}>
            {short ? (
              <>
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </>
            ) : (
              label
            )}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <a className="btn btn-paper" href={profile.resume} download>
          <Download />
          Resume
        </a>
      </div>
    </header>
  );
}
