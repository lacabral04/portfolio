import { profile } from "../data/content";
import { DoodleArrow, Download, Star } from "../components/Icons";
import { Sticker, Tape } from "../components/Kit";

export default function Hero() {
  return (
    <section id="top" className="flex flex-wrap items-center gap-12 pb-24 pt-9">
      <div className="min-w-0 flex-[1_1_480px]">
        <p className="m-0 origin-left -rotate-2 font-hand text-[34px] font-bold text-stamp">hi! I'm</p>
        <h1 className="mb-5 mt-0.5 font-display text-[clamp(44px,6.2vw,80px)] font-bold leading-[1.02] tracking-tight text-ink">
          {profile.name}
        </h1>
        <p className="mb-7 max-w-[32em] text-[19px] leading-relaxed">{profile.intro}</p>
        <div className="chips mb-8">
          {profile.roles.map((r) => (
            <span key={r.label} className={`chip ${r.color}`}>
              {r.label}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3.5">
          <a href="#work" className="btn btn-ink">
            See my work
          </a>
          <a href={profile.resume} download className="btn btn-paper">
            <Download />
            Download resume
          </a>
        </div>
      </div>

      <div className="relative flex min-w-0 flex-[1_1_380px] justify-center pb-[70px] pt-8">
        <Sticker rotate={4} delay={0.1} className="relative aspect-square w-[clamp(240px,30vw,340px)]">
          <img
            src={profile.photo}
            alt={profile.photoAlt}
            width="340"
            height="340"
            fetchPriority="high"
            className="block size-full rounded-full border-[10px] border-white object-cover shadow-[0_2px_0_rgb(31_58_95/0.1),0_22px_34px_-14px_rgb(31_58_95/0.5)]"
            style={{ objectPosition: "50% 32%" }}
          />
          <Tape color="#FF9E8F" style={{ top: 2, left: -18, transform: "rotate(-32deg)" }} />
          <Tape color="#9FD3FF" style={{ bottom: 18, right: -26, transform: "rotate(-28deg)" }} />
        </Sticker>

        <div aria-hidden="true" className="absolute right-0 top-0 hidden flex-col items-end text-ink sm:flex">
          <span className="rotate-6 font-hand text-[28px] font-bold">that's me!</span>
          <DoodleArrow />
        </div>

        <Sticker rotate={-5} delay={0.35} className="stk absolute bottom-1.5 left-0 w-[196px] rounded bg-note px-[18px] py-4">
          <p className="m-0 font-hand text-2xl font-bold leading-[1.1] text-on-sticker">{profile.status}</p>
          <p className="mb-0 mt-1.5 text-[13px] text-on-sticker">{profile.graduation}</p>
        </Sticker>

        <Sticker
          rotate={12}
          delay={0.5}
          lift
          aria-hidden="true"
          className="stk absolute bottom-[26px] right-[18px] flex size-16 items-center justify-center rounded-full bg-mint-soft"
        >
          <Star size={34} />
        </Sticker>
      </div>
    </section>
  );
}
