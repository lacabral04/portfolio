import { motion, useReducedMotion } from "motion/react";

/**
 * A sticker that "slaps" onto the page the first time it scrolls into view,
 * then settles at its tilt. With `lift`, it straightens and rises on hover.
 * Visitors who ask for reduced motion just see it in place.
 */
export function Sticker({ as = "div", rotate = 0, delay = 0, lift = false, className = "", style, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, scale: 1.25, rotate: rotate - 12 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ type: "spring", stiffness: 360, damping: 17, delay }}
      whileHover={lift && !reduce ? { rotate: 0, y: -4, scale: 1.03 } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Tape({ color = "#FFC845", className = "", style }) {
  return <span aria-hidden="true" className={`tape ${className}`} style={{ backgroundColor: color, ...style }} />;
}

/** The washi-tape label and big heading used at the top of each section. */
export function SectionHeading({ label, labelColor, labelTilt = -2, title, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <span
          className="inline-block px-4 py-1 font-display text-[15px] font-semibold text-on-sticker"
          style={{ background: labelColor, transform: `rotate(${labelTilt}deg)` }}
        >
          {label}
        </span>
        <h2 className="mt-3.5 font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] text-ink">{title}</h2>
      </div>
      {children}
    </div>
  );
}
