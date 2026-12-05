import { MotionConfig } from "motion/react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Certificates from "./sections/Certificates";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import { profile } from "./data/content";

export default function App() {
  return (
    // "user" = follow the visitor's reduce-motion setting everywhere
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <Hero />
        <Projects />
        <Certificates />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="px-4 pb-8 text-center text-sm text-muted">
        {profile.name} · {profile.location} · 2026
      </footer>
    </MotionConfig>
  );
}
