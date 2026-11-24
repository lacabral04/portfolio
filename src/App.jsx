import { MotionConfig } from "motion/react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Nex from "./sections/Nex";
import Learning from "./sections/Learning";
import Skills from "./sections/Skills";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import { profile } from "./data/content";

export default function App() {
  return (
    // "user" = follow the visitor's reduce-motion setting everywhere
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      {/* overflow-x-clip: stickers start 25% bigger before they "slap on"; never let that cause sideways scrolling */}
      <div className="overflow-x-clip">
      <div className="mx-auto max-w-[1180px] px-[clamp(16px,4vw,48px)]">
        <Header />
        <main id="main">
          <Hero />
          <Nex />
          <Learning />
          <Skills />
          <Certificates />
          <Contact />
        </main>
        <footer className="pb-9 pt-5 text-center text-sm text-muted">
          Designed and built by {profile.name} · Cavite, Philippines · 2026
        </footer>
      </div>
      </div>
    </MotionConfig>
  );
}
