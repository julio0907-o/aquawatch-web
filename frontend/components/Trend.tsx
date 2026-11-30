import { PARAMS } from "@/lib/status";
import type { ParamKey, Reading } from "@/lib/types";

export default function Trend({ series, k }: { series: Reading[]; k: ParamKey }) {
  const v = series.map((r) => r[k]);
  const min = Math.min(...v);
  const max = Math.max(...v);
  const span = max - min || 1; 

  const W = 320, H = 130;
  const left = 40, right = 10, top = 14, bottom = 24;
  const innerW = W - left - right;
  const innerH = H - top - bottom;

  const pts = v.map((n, i) => [
    left + i * (innerW / (v.length - 1)),     
    top + innerH - ((n - min) / span) * innerH, 
  ]);

  const p = PARAMS[k];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="trend"
      role="img"
      aria-label={`Tren ${p.label} 7 hari terakhir: ${v.join(", ")} ${p.unit}`}
    >
      <line x1={left} x2={W - right} y1={top} y2={top} className="grid-line" />
      <line x1={left} x2={W - right} y1={top + innerH} y2={top + innerH} className="grid-line" />

      <text x={left - 6} y={top + 4} textAnchor="end" className="axis">{max}</text>
      <text x={left - 6} y={top + innerH + 4} textAnchor="end" className="axis">{min}</text>

      <polyline
        points={pts.map((q) => q.join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="currentColor" />
      ))}

      {pts.map(([x], i) => (
        <text key={series[i].day} x={x} y={H - 6} textAnchor="middle" className="axis">
          {series[i].day}
        </text>
      ))}
    </svg>
  );
}