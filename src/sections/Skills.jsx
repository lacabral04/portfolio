import { skills } from "../data/content";
import { groupIcons } from "../components/Icons";
import { SectionHeading } from "../components/Kit";

export default function Skills() {
  return (
    <section id="skills" className="pb-24 pt-6">
      <SectionHeading label="Sticker sheet" labelColor="rgb(184 235 217 / 0.95)" title="Tools I work with" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-9 rounded-[26px] border-2 border-dashed border-line bg-card p-[clamp(22px,4vw,40px)]">
        {skills.map((g) => {
          const Icon = groupIcons[g.icon];
          return (
            <div key={g.group}>
              <h3 className="mb-4 mt-0 flex items-center gap-2 font-display text-xl text-ink">
                <Icon />
                {g.group}
              </h3>
              <div className="chips">
                {g.items.map((item) => (
                  <span key={item} className={`chip ${g.color}`}>
                    {item}
                  </span>
                ))}
              </div>
              {g.note && <p className="mb-0 mt-3.5 font-hand text-xl text-ink">{g.note}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
