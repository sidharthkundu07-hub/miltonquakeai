import { useMemo } from "react";

/**
 * Fixed, full-viewport field of small twinkling dots — fits the
 * "space observatory" theme already established by grid-bg / glass /
 * cyan-glow. Pure CSS animation, generated once per mount so the
 * layout doesn't jump around on re-render.
 */
export function StarField({ count = 70 }: { count?: number }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1, // 1–3px
      duration: 3 + Math.random() * 5, // 3–8s
      delay: Math.random() * 5,
      maxOpacity: 0.4 + Math.random() * 0.5,
    }));
  }, [count]);

  return (
    <div className="star-field" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star-dot"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            ["--star-duration" as any]: `${s.duration}s`,
            ["--star-delay" as any]: `${s.delay}s`,
            ["--star-max-opacity" as any]: s.maxOpacity,
          }}
        />
      ))}
    </div>
  );
}
