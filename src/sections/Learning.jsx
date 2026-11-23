import { learningProgress, lessons } from "../data/content";
import { SectionHeading, Sticker } from "../components/Kit";

export function ProgressDots({ done, total }) {
  return (
    <div role="img" aria-label={`${done} of ${total} courses completed`} className="flex flex-wrap gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`dot ${i < done ? "on" : ""}`} />
      ))}
    </div>
  );
}

export default function Learning() {
  return (
    <section id="learning" className="pb-24 pt-6">
      <SectionHeading label="Learning log" labelColor="rgb(159 211 255 / 0.85)" labelTilt={2} title="Learning data, one notebook at a time">
        <Sticker rotate={6} className="stk rounded bg-note px-[18px] py-2 font-hand text-[28px] font-bold text-on-sticker">
          still learning!
        </Sticker>
      </SectionHeading>
      <p className="-mt-3 mb-8 max-w-[36em] text-[17px] leading-relaxed">
        Notes from the guided projects in IBM's Data Analysis with Python course. Small projects, real lessons.
      </p>

      <div className="graph grid grid-cols-1 gap-6 md:grid-cols-2 rounded-[22px] p-[clamp(18px,3vw,32px)] shadow-[0_24px_40px_-26px_rgb(31_58_95/0.4)]">
        {lessons.map((l, i) => (
          <Sticker
            key={l.tag}
            as="article"
            rotate={l.rotate}
            delay={i * 0.1}
            className="lined flex flex-col gap-2.5 rounded-md py-[22px] pl-[58px] pr-[22px] shadow-[0_14px_26px_-18px_rgb(31_58_95/0.5)]"
          >
            <p className="m-0 font-display text-[13px] font-semibold tracking-[1.5px] text-sky-ink">{l.tag}</p>
            <h3 className="m-0 font-display text-[23px] leading-tight text-ink">{l.title}</h3>
            <p className="m-0 text-[15px] leading-relaxed">{l.body}</p>
            <p className="mb-0 mt-auto font-hand text-[22px] leading-tight text-ink">{l.note}</p>
          </Sticker>
        ))}

        <Sticker
          as="article"
          rotate={1.5}
          delay={0.3}
          className="flex flex-col gap-3 rounded-2xl border-[3px] border-dashed border-sky bg-card/70 p-6"
        >
          <p className="m-0 font-display text-[13px] font-semibold tracking-[1.5px] text-sky-ink">NEXT UP</p>
          <h3 className="m-0 font-display text-[23px] leading-tight text-ink">My first original data project</h3>
          <p className="m-0 text-[15px] leading-relaxed">
            Coming soon. Meanwhile I'm working through the {learningProgress.name}.
          </p>
          <ProgressDots done={learningProgress.done} total={learningProgress.total} />
          <p className="m-0 text-sm text-muted">
            {learningProgress.done} of {learningProgress.total} courses
          </p>
          <div className="chips mt-auto">
            {["Python", "pandas", "scikit-learn", "seaborn"].map((t) => (
              <span key={t} className="chip bg-sky-soft">
                {t}
              </span>
            ))}
          </div>
        </Sticker>
      </div>
    </section>
  );
}
