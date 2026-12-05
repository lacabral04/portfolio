import { certificates, ibmProgram } from "../data/content";
import { Reveal, SectionHeading } from "../components/Kit";

export default function Certificates() {
  const { done, total } = ibmProgram.progress;
  return (
    <section id="certs" className="pb-16">
      <SectionHeading eyebrow="Certifications" title={`${certificates.length} verified certificates`}>
        <span className="text-sm text-muted">Click any card to verify it</span>
      </SectionHeading>

      <Reveal className="card mb-4 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="m-0 font-bold text-ink">{ibmProgram.title}</p>
          <p className="m-0 text-sm text-muted">
            {ibmProgram.issuer} · {done} of {total} courses · {ibmProgram.expected}
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="IBM certificate progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          className="h-2 w-full overflow-hidden rounded-full bg-line sm:w-56"
        >
          <div className="h-full rounded-full bg-accent" style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {certificates.map((c, i) => (
          <Reveal key={c.verifyUrl} delay={Math.min(i, 4) * 0.04}>
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Verify ${c.issuer} ${c.name} certificate (opens in a new tab)`}
              className="card group block h-full p-2.5 text-body no-underline transition-colors hover:border-accent hover:text-body"
            >
              <img
                src={c.image}
                alt={`${c.name} certificate`}
                loading="lazy"
                width="560"
                height="431"
                className="block aspect-[1.3] w-full rounded-md border border-line bg-white object-cover"
              />
              <p className="mx-0.5 mb-0 mt-2.5 text-sm font-semibold leading-snug text-ink">{c.name}</p>
              <p className="mx-0.5 mb-0 mt-0.5 flex justify-between gap-2 text-[13px] text-muted">
                <span>
                  {c.issuer} · {c.date}
                </span>
                <span className="font-semibold text-accent group-hover:underline">Verify ↗</span>
              </p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
