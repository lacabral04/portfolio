import { certificates } from "../data/content";
import { SectionHeading, Sticker } from "../components/Kit";
import { ProgressDots } from "./Learning";

export default function Certificates() {
  return (
    <section id="certs" className="pb-24 pt-6">
      <SectionHeading label="Stamps collected" labelColor="rgb(255 158 143 / 0.85)" labelTilt={2} title="Certificates" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
        {certificates.map((c, i) => (
          <Sticker
            key={c.title}
            as="article"
            rotate={c.rotate}
            delay={i * 0.1}
            lift
            className={`flex flex-col gap-2.5 rounded-[14px] border-[3px] border-dashed bg-card p-[22px] ${c.border}`}
          >
            <p className={`m-0 font-display text-[13px] font-semibold tracking-[1px] ${c.ink}`}>{c.issuer}</p>
            <h3 className="m-0 font-display text-[21px] leading-tight text-ink">{c.title}</h3>
            {c.progress && (
              <>
                <ProgressDots done={c.progress.done} total={c.progress.total} />
                <p className="m-0 text-sm text-muted">
                  {c.progress.done} of {c.progress.total} courses
                </p>
              </>
            )}
          </Sticker>
        ))}
      </div>
    </section>
  );
}
