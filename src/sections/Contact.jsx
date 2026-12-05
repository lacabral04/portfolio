import { useState } from "react";
import { profile } from "../data/content";
import { Reveal } from "../components/Kit";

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
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section id="contact" className="pb-14">
      <Reveal className="card flex flex-wrap items-center justify-between gap-6 p-6 sm:p-9">
        <div className="min-w-0 flex-[1_1_320px]">
          <h2 className="mb-1.5 mt-0 text-[clamp(24px,3vw,30px)] font-bold tracking-tight text-ink">Let's talk</h2>
          <p className="m-0">
            Open to an OJT in data analytics or software engineering. Email me at{" "}
            <a href={`mailto:${profile.email}`} className="font-semibold">
              {profile.email}
            </a>
            .
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button type="button" onClick={copyEmail} className="btn btn-primary">
            {copied ? "Copied!" : "Copy email"}
          </button>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
            GitHub
          </a>
        </div>
        <p aria-live="polite" className="sr-only">
          {copied ? "Email address copied to clipboard" : ""}
        </p>
      </Reveal>
    </section>
  );
}
