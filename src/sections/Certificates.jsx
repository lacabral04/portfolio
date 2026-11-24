import { ibmProgram, otherCertificates } from "../data/content";
import { SectionHeading, Sticker } from "../components/Kit";
import { ProgressDots } from "./Learning";

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </svg>
  );
}

/** A course certificate as a small polaroid; the whole polaroid links to its verification page. */
function CoursePolaroid({ course, index }) {
  const tilt = [-3, 2, -1.5, 3, -2, 1.5, -2.5][index % 7];
  if (!course.image || !course.verifyUrl) {
    // Completed, but no certificate file/link added yet: show a plain sticker.
    return (
      <Sticker rotate={tilt} delay={index * 0.05} className="flex min-h-[120px] flex-col justify-center rounded-md border-2 border-dashed border-line bg-card/70 p-3 text-center">
        <p className="m-0 font-display text-sm font-semibold leading-snug text-ink">{course.name}</p>
        <p className="mb-0 mt-1 text-xs text-muted">Completed</p>
      </Sticker>
    );
  }
  return (
    <Sticker as="figure" rotate={tilt} delay={index * 0.05} lift className="m-0">
      <a
        href={course.verifyUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Verify ${course.name} certificate on Coursera (opens in a new tab)`}
        className="block bg-white p-2 pb-2.5 text-on-sticker no-underline shadow-[0_14px_24px_-14px_rgb(31_58_95/0.55)] hover:text-on-sticker"
      >
        <img src={course.image} alt={`${course.name} certificate`} loading="lazy" width="560" height="433" className="block aspect-[1.3] w-full object-cover" />
        <figcaption className="mt-2 px-0.5">
          <span className="block font-display text-[13px] font-semibold leading-snug">{course.name}</span>
          <span className="mt-1 flex items-center justify-between gap-2 text-xs text-[#44546A]">
            {course.date}
            <span className="inline-flex items-center gap-1 font-semibold text-[#285E96]">
              Verify <ExternalIcon />
            </span>
          </span>
        </figcaption>
      </a>
    </Sticker>
  );
}

function OtherCertificate({ cert, index }) {
  return (
    <Sticker
      as="article"
      rotate={cert.rotate}
      delay={index * 0.1}
      className={`flex flex-col gap-3 rounded-[14px] border-[3px] border-dashed bg-card p-[22px] ${cert.border}`}
    >
      <p className={`m-0 font-display text-[13px] font-semibold tracking-[1px] ${cert.ink}`}>
        {cert.issuer} · {cert.date.toUpperCase()}
      </p>
      <h3 className="m-0 font-display text-[21px] leading-tight text-ink">{cert.title}</h3>
      {cert.skills && <p className="m-0 text-sm text-muted">{cert.skills}</p>}
      {cert.image && (
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${cert.verifyLabel || "Verify"}: ${cert.title} certificate (opens in a new tab)`}
          className="mt-1 block rotate-1 bg-white p-2 shadow-[0_14px_24px_-14px_rgb(31_58_95/0.55)] transition-transform hover:rotate-0 hover:scale-[1.02]"
        >
          <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" width="760" height="588" className="block w-full" />
        </a>
      )}
      {cert.verifyUrl && (
        <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="btn btn-paper mt-auto self-start text-[15px]">
          {cert.verifyLabel || "Verify credential"}
          <ExternalIcon />
        </a>
      )}
    </Sticker>
  );
}

export default function Certificates() {
  const withLinks = ibmProgram.courses.filter((c) => c.verifyUrl).length;
  return (
    <section id="certs" className="pb-24 pt-6">
      <SectionHeading label="Stamps collected" labelColor="rgb(255 158 143 / 0.85)" labelTilt={2} title="Certificates">
        <p className="m-0 max-w-[22em] font-hand text-[22px] leading-tight text-ink">click any certificate to verify it</p>
      </SectionHeading>

      {/* IBM program: progress + a sheet of course certificates */}
      <Sticker rotate={-0.5} className="rounded-[18px] border-[3px] border-dashed border-mint bg-card p-[clamp(18px,3vw,30px)]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="m-0 font-display text-[13px] font-semibold tracking-[1px] text-mint-ink">
              {ibmProgram.issuer} · IN PROGRESS
            </p>
            <h3 className="mb-0 mt-1.5 font-display text-[clamp(21px,2.4vw,26px)] leading-tight text-ink">{ibmProgram.title}</h3>
          </div>
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <ProgressDots done={ibmProgram.progress.done} total={ibmProgram.progress.total} />
            <p className="m-0 text-sm text-muted">
              {ibmProgram.progress.done} of {ibmProgram.progress.total} courses · {ibmProgram.expected}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {ibmProgram.courses.map((c, i) => (
            <CoursePolaroid key={c.name} course={c} index={i} />
          ))}
        </div>
        <p className="mb-0 mt-5 text-sm text-muted">
          {withLinks} course certificates verifiable on Coursera.
        </p>
      </Sticker>

      {/* Other certificates */}
      <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-start gap-6">
        {otherCertificates.map((c, i) => (
          <OtherCertificate key={c.title} cert={c} index={i} />
        ))}
      </div>
    </section>
  );
}
