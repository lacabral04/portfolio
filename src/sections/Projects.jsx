import { dataProject, nex } from "../data/content";
import DemoVideo from "../components/DemoVideo";
import { Reveal, SectionHeading } from "../components/Kit";

const Tags = ({ items }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((t) => (
      <span key={t} className="tag">
        {t}
      </span>
    ))}
  </div>
);

export default function Projects() {
  return (
    <section id="projects" className="pb-16">
      <SectionHeading eyebrow="Projects" title="What I've built" />

      <Reveal as="article" className="card mb-5 p-5 sm:p-7">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="m-0 text-xl font-bold text-ink sm:text-[22px]">{nex.title}</h3>
          <span className="text-sm text-muted">{nex.dates}</span>
        </div>
        <div className="mb-5">
          <Tags items={nex.badges} />
        </div>

        <div className="mb-6 grid gap-5 md:grid-cols-[220px_minmax(0,1fr)]">
          <figure className="m-0 mx-auto w-full max-w-[220px]">
            <DemoVideo
              src={nex.appVideo.src}
              poster={nex.appVideo.poster}
              label="NEX commuter app demo: live bus map, routes, reports, and the notify-me alert"
              className="block aspect-[540/1158] w-full rounded-[10px] border border-line bg-paper object-cover"
            />
            <figcaption className="mt-1.5 text-[13px] text-muted">Commuter app</figcaption>
          </figure>
          <figure className="m-0 min-w-0">
            <DemoVideo
              src={nex.operatorVideo.src}
              poster={nex.operatorVideo.poster}
              label="NEX operator dashboard demo: fleet map, building a route, the route list, and trip reports"
              className="block aspect-video w-full rounded-[10px] border border-line bg-paper object-cover"
            />
            <figcaption className="mt-1.5 text-[13px] text-muted">Operator dashboard</figcaption>
          </figure>
        </div>

        <p className="mb-2 mt-0 font-semibold text-ink">At a glance</p>
        <ul className="mb-5 mt-0 grid list-disc gap-1.5 pl-5 marker:text-accent">
          {nex.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Tags items={nex.tech} />
      </Reveal>

      <Reveal as="article" className="card flex flex-wrap gap-x-10 gap-y-4 p-5 sm:px-7 sm:py-6">
        <div className="min-w-0 flex-[1_1_260px]">
          <p className="mb-1 mt-0 text-[13px] text-muted">{dataProject.label}</p>
          <h3 className="mb-3 mt-0 text-lg font-bold text-ink sm:text-xl">{dataProject.title}</h3>
          <div className="mb-3">
            <Tags items={dataProject.tech} />
          </div>
          <a href={dataProject.repo} target="_blank" rel="noreferrer" className="text-[15px] font-semibold">
            View on GitHub ↗
          </a>
        </div>
        <ul className="m-0 grid min-w-0 flex-[1_1_400px] list-disc content-start gap-1.5 pl-5 marker:text-accent">
          {dataProject.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
