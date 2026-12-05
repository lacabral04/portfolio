import { certificates, ibmProgram, profile } from "../data/content";
import { Reveal } from "../components/Kit";

export default function Hero() {
  const facts = [
    ["NEX", "Lead developer, live bus tracking"],
    [String(certificates.length), "Verified certificates"],
    [`${ibmProgram.progress.done} / ${ibmProgram.progress.total}`, "IBM Data Science courses"],
    ["Jul 2027", "Expected graduation"],
  ];

  return (
    <section id="top" className="pb-16 pt-10 sm:pt-16">
      <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:gap-12">
        <div className="min-w-0 flex-1">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1 className="mb-3 mt-0 text-[clamp(32px,5vw,48px)] font-bold leading-[1.1] tracking-tight text-ink">{profile.name}</h1>
          <p className="mb-2 mt-0 text-lg font-semibold text-accent sm:text-xl">{profile.title}</p>
          <p className="mb-7 mt-0 max-w-[34em] text-[17px]">{profile.intro}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn btn-primary">
              View projects
            </a>
            <a href={profile.resume} download className="btn btn-secondary">
              Download resume
            </a>
          </div>
        </div>
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          width="300"
          height="300"
          fetchPriority="high"
          className="size-28 flex-none rounded-2xl border border-line object-cover md:size-[300px]"
        />
      </div>

      <Reveal className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {facts.map(([value, label]) => (
          <div key={label} className="card px-4 py-3.5 sm:px-5 sm:py-4">
            <p className="m-0 text-xl font-bold text-accent sm:text-2xl">{value}</p>
            <p className="m-0 text-[13px] text-muted sm:text-sm">{label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
