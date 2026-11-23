import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Silent looping demo video.
 * - Plays only while on screen (saves data and battery), pauses otherwise.
 * - For visitors who prefer reduced motion it never autoplays; it shows
 *   the poster with normal play controls instead.
 */
export default function DemoVideo({ src, poster, label, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduce}
    />
  );
}
