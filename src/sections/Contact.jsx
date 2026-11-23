import { useState } from "react";
import { profile } from "../data/content";
import { Briefcase, Check, Code, Copy, Download, Mail, Sun } from "../components/Icons";
import { Sticker, Tape } from "../components/Kit";

// Older/stricter browsers: copy through a hidden text box instead.
function legacyCopy(text) {
  const box = document.createElement("textarea");
  box.value = text;
  box.setAttribute("readonly", "");
  box.style.position = "fixed";
  box.style.opacity = "0";
  document.body.appendChild(box);
  box.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  box.remove();
  return ok;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    let ok = false;
    try {
      // Some browsers leave the clipboard request hanging; give up after 1s.
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 1000));
      await Promise.race([navigator.clipboard.writeText(profile.email), timeout]);
      ok = true;
    } catch {
      ok = legacyCopy(profile.email);
    }
    if (!ok) {
      // Last resort: open the visitor's email app instead.
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section id="contact" className="pb-16 pt-6">
      <Sticker
        rotate={-0.8}
        className="relative mx-auto flex max-w-[880px] flex-wrap gap-8 rounded-[10px] bg-card p-[clamp(24px,5vw,48px)] shadow-[0_2px_0_rgb(31_58_95/0.06),0_30px_50px_-28px_rgb(31_58_95/0.5)]"
      >
        <Tape color="#FFC845" style={{ top: -13, left: "50%", marginLeft: -52, transform: "rotate(2deg)" }} />
        <div className="min-w-0 flex-[1_1_320px] pr-2">
          <h2 className="mb-3 mt-0 font-display text-[clamp(30px,3.6vw,42px)] font-bold leading-[1.1] text-ink">Let's work together</h2>
          <p className="m-0 font-hand text-[28px] leading-[1.2] text-ink">
            I'm looking for an OJT in data, software, or cloud. Send me a message!
          </p>
        </div>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5 border-l-0 border-dashed border-line text-base sm:border-l-2 sm:pl-7">
          <a href={`mailto:${profile.email}`} className="flex min-h-11 items-center gap-2.5 font-bold">
            <Mail />
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2.5 font-bold">
            <Briefcase />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2.5 font-bold">
            <Code />
            {profile.githubLabel}
          </a>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <button type="button" onClick={copyEmail} className="btn btn-ink">
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied!" : "Copy email"}
            </button>
            <a href={profile.resume} download className="btn btn-paper">
              <Download />
              Download resume
            </a>
          </div>
          <p aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard" : ""}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="absolute right-[18px] top-[18px] hidden h-[84px] w-[70px] rotate-[8deg] items-center justify-center border-[3px] border-dotted border-stamp bg-note text-on-sticker sm:flex"
        >
          <Sun />
        </div>
      </Sticker>
    </section>
  );
}
