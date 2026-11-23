import { useReducedMotion } from "motion/react";
import { nex } from "../data/content";
import DemoVideo from "../components/DemoVideo";
import { Star } from "../components/Icons";
import { SectionHeading, Sticker, Tape } from "../components/Kit";

const starFills = ["#FFC845", "#9FD3FF", "#B8EBD9", "#FFC2B8", "#FFD966"];

/** Dotted arrow between two diagram boxes: sideways on wide screens, downward on phones. */
function Connector({ label }) {
  return (
    <div aria-hidden="true" className="relative flex w-full justify-center py-1 sm:w-auto sm:min-w-[60px] sm:flex-1 sm:flex-col sm:items-stretch sm:gap-1.5 sm:py-0">
      <div className="flow-v sm:hidden" />
      <span className="absolute left-1/2 top-1/2 ml-3 -translate-y-1/2 font-hand text-lg leading-none text-ink sm:static sm:ml-0 sm:translate-y-0 sm:text-center">
        {label}
      </span>
      <div className="flow hidden sm:block" />
    </div>
  );
}

// The road from Alfonso to PITX; the bus drives along this exact curve.
const ROUTE = "M 26 74 C 100 24, 200 124, 294 66";

function BusShape() {
  // Drawn so the wheels sit on the point it is placed at.
  return (
    <g stroke="#1F3A5F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-19" y="-25" width="38" height="18" rx="5" fill="#FFC845" />
      <path d="M-19 -17h38M-8 -25v8M3 -25v8" fill="none" />
      <circle cx="-9" cy="-5" r="3.5" fill="#fff" />
      <circle cx="10" cy="-5" r="3.5" fill="#fff" />
    </g>
  );
}

function RouteDoodle() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 320 132" className="block h-auto w-full text-ink" role="img" aria-label="Field-tested route from Alfonso, Cavite to PITX">
      <path id="nex-route" className="march" d={ROUTE} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="26" cy="74" r="7" fill="#FF9E8F" stroke="currentColor" strokeWidth="2" />
      <circle cx="294" cy="66" r="7" fill="#9FD3FF" stroke="currentColor" strokeWidth="2" />
      <text x="14" y="104" className="fill-ink font-display text-[15px] font-semibold">Alfonso</text>
      <text x="306" y="96" textAnchor="end" className="fill-ink font-display text-[15px] font-semibold">PITX</text>
      {reduce ? (
        <g transform="translate(152 74)">
          <BusShape />
        </g>
      ) : (
        <g>
          <BusShape />
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
            <mpath href="#nex-route" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.9;1" dur="6s" repeatCount="indefinite" />
        </g>
      )}
    </svg>
  );
}

export default function Nex() {
  return (
    <section id="work" className="pb-24 pt-6">
      <SectionHeading label="Featured project" labelColor="rgb(255 200 69 / 0.8)" title={nex.title}>
        <p className="m-0 -rotate-2 font-hand text-[26px] font-bold text-ink">{nex.aside}</p>
      </SectionHeading>

      {/* Main project card */}
      <div className="relative flex flex-wrap gap-10 rounded-[22px] bg-card p-[clamp(22px,4vw,44px)] shadow-[0_2px_0_rgb(31_58_95/0.06),0_24px_40px_-24px_rgb(31_58_95/0.4)]">
        <Tape color="#9FD3FF" style={{ top: -12, left: 46, transform: "rotate(-4deg)" }} />
        <Tape color="#FF9E8F" style={{ top: -12, right: 60, transform: "rotate(5deg)" }} />

        <div className="flex min-w-0 flex-[1_1_260px] flex-col items-center gap-3">
          <Sticker rotate={-3} delay={0.1} className="w-[250px] rounded-[38px] bg-on-sticker p-2.5 ring-1 ring-white/10 shadow-[0_26px_40px_-20px_rgb(31_58_95/0.7)]">
            <DemoVideo
              src={nex.appVideo.src}
              poster={nex.appVideo.poster}
              label="NEX commuter app demo: live bus map, routes, reports, and the notify-me alert"
              className="block aspect-[540/1158] w-full rounded-[28px] bg-card object-cover"
            />
          </Sticker>
          <p className="m-0 font-hand text-[22px] text-ink">the commuter app</p>
        </div>

        <div className="min-w-0 flex-[1_1_420px]">
          <div className="chips mb-5">
            {nex.badges.map((b, i) => (
              <span key={b} className={`chip ${i === 0 ? "bg-sun-soft" : "bg-sticker-paper"}`}>
                {b}
              </span>
            ))}
          </div>
          <p className="mb-6 mt-0 text-lg leading-[1.65]">{nex.summary}</p>
          <ul className="mb-7 flex list-none flex-col gap-3 p-0 text-base leading-normal">
            {nex.highlights.map((h, i) => (
              <li key={h} className="flex gap-3">
                <Star fill={starFills[i % starFills.length]} className="mt-0.5 flex-none" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="chips">
            {nex.tech.map((t) => (
              <span key={t.label} className={`chip ${t.color}`}>
                {t.label}
              </span>
            ))}
          </div>
        </div>

        <Sticker
          rotate={-12}
          delay={0.4}
          role="img"
          aria-label="Partner stamp: TEN TEN bus operator"
          className="absolute right-[22px] top-[18px] hidden size-[118px] flex-col items-center justify-center rounded-full border-[3px] border-dashed border-stamp bg-card/90 text-center text-stamp md:flex"
        >
          <span className="font-display text-xs font-semibold tracking-[1.5px]">PARTNER</span>
          <span className="font-display text-[22px] font-bold leading-[1.1]">TEN TEN</span>
          <span className="font-display text-[11px] font-semibold tracking-[1px]">BUS OPERATOR</span>
        </Sticker>
      </div>

      {/* Operator dashboard video in a browser frame */}
      <Sticker rotate={0.6} className="relative mt-12 rounded-[18px] bg-card p-3 shadow-[0_24px_40px_-24px_rgb(31_58_95/0.45)]">
        <Tape color="#FFC845" style={{ top: -13, left: "50%", marginLeft: -52, transform: "rotate(-3deg)" }} />
        <div className="flex items-center gap-2 px-2 pb-3 pt-1" aria-hidden="true">
          <span className="size-3 rounded-full bg-coral" />
          <span className="size-3 rounded-full bg-sun" />
          <span className="size-3 rounded-full bg-mint" />
          <span className="ml-3 rounded-full bg-paper px-4 py-1 text-[13px] text-muted">NEX operator dashboard</span>
        </div>
        <DemoVideo
          src={nex.operatorVideo.src}
          poster={nex.operatorVideo.poster}
          label="NEX operator dashboard demo: fleet map, building a route in the route maker, the route list, and trip reports"
          className="block aspect-video w-full rounded-xl bg-paper object-cover"
        />
      </Sticker>
      <p className="mb-0 mt-3 text-center font-hand text-[22px] text-ink">the operator dashboard: build a route, then watch it go live</p>

      {/* Screenshot polaroids */}
      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        {nex.shots.map((s, i) => (
          <Sticker
            key={s.src}
            rotate={[-4, 3, -2, 4][i]}
            delay={i * 0.08}
            lift
            as="figure"
            className="m-0 bg-white p-2.5 pb-3 shadow-[0_16px_28px_-16px_rgb(31_58_95/0.5)]"
          >
            <img
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className={`block aspect-[3/4] w-full object-cover ${s.tall ? "object-top" : "object-left-top"}`}
            />
            <figcaption className="mt-2 text-center font-hand text-xl leading-tight text-on-sticker">{s.caption}</figcaption>
          </Sticker>
        ))}
      </div>

      {/* How it works + route */}
      <div className="mt-12 flex flex-wrap gap-7">
        <div className="flex min-w-0 flex-[1_1_640px] flex-col rounded-[18px] bg-card px-7 py-6 shadow-[0_16px_30px_-22px_rgb(31_58_95/0.45)]">
          <p className="mb-5 mt-0 font-hand text-[26px] font-bold text-ink">how the location data moves</p>
          <div className="flex flex-1 flex-col items-center gap-1 sm:flex-row sm:gap-3">
            <span className="chip shrink-0 bg-sun-soft">Conductor's phone</span>
            <Connector label="GPS" />
            <span className="chip shrink-0 bg-mint-soft">Firebase</span>
            <Connector label="by route" />
            <div className="flex shrink-0 flex-col items-center gap-2.5 sm:items-start">
              <span className="chip bg-sky-soft">Commuter app</span>
              <span className="chip bg-sky-soft">Operator dashboard</span>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_300px] rounded-[18px] bg-card px-7 py-6 shadow-[0_16px_30px_-22px_rgb(31_58_95/0.45)]">
          <p className="mb-1 mt-0 font-hand text-[26px] font-bold text-ink">field-tested route</p>
          <RouteDoodle />
        </div>
      </div>
    </section>
  );
}
