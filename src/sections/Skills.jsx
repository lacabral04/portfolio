import { skills } from "../data/content";
import { Reveal, SectionHeading } from "../components/Kit";

export default function Skills() {
  return (
    <section id="skills" className="pb-16">
      <SectionHeading eyebrow="Skills" title="Tools I work with" />
      <Reveal className="card px-5 sm:px-7">
        <dl className="m-0">
          {skills.map((s, i) => (
            <div key={s.group} className={`flex flex-col gap-1 py-4 sm:flex-row sm:gap-6 ${i ? "border-t border-line" : ""}`}>
              <dt className="w-28 flex-none font-semibold text-ink">{s.group}</dt>
              <dd className="m-0">{s.items}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
