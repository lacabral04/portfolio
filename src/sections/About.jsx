import { education, experience } from "../data/content";
import { Reveal } from "../components/Kit";

function InfoCard({ eyebrow, title, meta, text }) {
  return (
    <Reveal className="card px-5 py-5 sm:px-7 sm:py-6">
      <p className="eyebrow">{eyebrow}</p>
      <p className="m-0 font-bold text-ink">{title}</p>
      <p className="mb-2 mt-0 text-sm text-muted">{meta}</p>
      <p className="m-0">{text}</p>
    </Reveal>
  );
}

export default function About() {
  return (
    <section aria-label="Experience and education" className="grid gap-5 pb-16 md:grid-cols-2">
      <InfoCard eyebrow="Experience" title={experience.title} meta={experience.dates} text={experience.text} />
      <InfoCard eyebrow="Education" title={education.title} meta={education.school} text={education.text} />
    </section>
  );
}
