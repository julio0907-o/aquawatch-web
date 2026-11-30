import { useState } from "react";
import { Link } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { Gate } from "@/components/States";
import StatusBadge from "@/components/StatusBadge";
import { LEVEL, ORDER, latest, overall, rank } from "@/lib/status";
import type { Sensor } from "@/lib/types";

export default function Peta({ sensors = [] }: { sensors: Sensor[] }) {
  const [sel, setSel] = useState<string | null>(null);

  return (
    <AppLayout title="Peta – AquaWatch">
      <h1>Peta sensor</h1>
      <p className="lead">Pilih satu titik untuk melihat statusnya.</p>

      <ul className="legend" aria-label="Keterangan status">
        {ORDER.map((l) => (
          <li key={l}>
            <StatusBadge level={l} />
          </li>
        ))}
      </ul>

      <Gate sensors={sensors}>
        {(d) => {
          const worst = [...d].sort((a, b) => rank(b) - rank(a))[0];
          const cur = d.find((s) => s.id === sel) ?? worst;

          return (
            <div className="mapwrap">
              <div className="map" role="group" aria-label="Peta skema titik sensor">
                <svg className="river" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path
                    d="M0 20 C30 10 40 60 60 55 S90 70 100 90"
                    fill="none"
                    stroke="#8CC3CF"
                    strokeWidth="6"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {d.map((s) => {
                  const lv = overall(latest(s));
                  return (
                    <button
                      key={s.id}
                      className={`pin ${lv}`}
                      style={{ left: `${s.x}%`, top: `${s.y}%` }}
                      aria-pressed={cur.id === s.id}
                      aria-label={`${s.name}, ${LEVEL[lv].text}`}
                      onClick={() => setSel(s.id)}
                    >
                      {LEVEL[lv].icon}
                    </button>
                  );
                })}
              </div>

              <aside className="panel" aria-live="polite">
                <h2>{cur.name}</h2>
                <span className="muted">{cur.area}</span>
                <StatusBadge level={overall(latest(cur))} />
                <p>{LEVEL[overall(latest(cur))].advice}</p>
                <Link href={`/sensor/${cur.id}`} className="btn primary">
                  Lihat detail
                </Link>
              </aside>
            </div>
          );
        }}
      </Gate>
    </AppLayout>
  );
}