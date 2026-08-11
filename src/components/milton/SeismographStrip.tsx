import { useMemo } from "react";

/**
 * Thin, full-width scrolling waveform strip — reads like an actual
 * seismograph pen tracing ground motion. Driven by the same `history`
 * array already powering AnalyticsCharts, so no extra data plumbing.
 * Colored by current risk level via the existing --success/--warning/
 * --danger tokens.
 */
export function SeismographStrip({
  history,
  risk,
}: {
  history: Array<Record<string, number>>;
  risk: number;
}) {
  const color = risk >= 78 ? "var(--danger)" : risk >= 50 ? "var(--warning)" : "var(--success)";

  const points = useMemo(() => {
    const width = 1000;
    const height = 40;
    const mid = height / 2;
    const values = history.map((h) => Number(h.risk ?? 0));
    const max = Math.max(1, ...values);
    const step = width / Math.max(1, values.length - 1);

    return values
      .map((v, i) => {
        const x = i * step;
        const amplitude = (v / max) * (mid - 4);
        // alternate sign per point for a jagged seismograph look, scaled by amplitude
        const y = mid + Math.sin(i * 1.7) * amplitude;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [history]);

  return (
    <div className="w-full border-y border-primary/10 bg-background/40 backdrop-blur-sm overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        className="w-full h-10 block"
      >
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.85"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      </svg>
    </div>
  );
}
