interface SparklineProps {
  values: number[];
  stroke?: string;
  fill?: string;
  height?: number;
  className?: string;
}

/**
 * Minimal inline SVG sparkline — no external chart library.
 * Kept deterministic so it renders identically on server and client.
 */
export function Sparkline({
  values,
  stroke = "currentColor",
  fill = "rgba(124,245,196,0.12)",
  height = 36,
  className = "",
}: SparklineProps) {
  if (values.length < 2) return null;
  const w = 100;
  const h = height;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const step = w / (values.length - 1);

  const points = values.map((v, i) => {
    const x = i * step;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });

  const path = `M${points.join(" L")}`;
  const area = `${path} L${w},${h} L0,${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
      aria-hidden
    >
      <path d={area} fill={fill} />
      <path d={path} fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
