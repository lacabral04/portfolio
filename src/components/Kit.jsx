import { motion } from "motion/react";

/** Gentle fade-up the first time content scrolls into view (off for reduced motion via MotionConfig). */
export function Reveal({ as = "div", delay = 0, className = "", children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Small uppercase label + section heading, with optional content on the right. */
export function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="m-0 text-[clamp(24px,3vw,30px)] font-bold leading-tight tracking-tight text-ink">{title}</h2>
      </div>
      {children}
    </div>
  );
}
