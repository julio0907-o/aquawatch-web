import { Link } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { Gate } from "@/components/States";
import StatusBadge from "@/components/StatusBadge";
import { LEVEL, ORDER, latest, overall, rank } from "@/lib/status";
import type { Sensor } from "@/lib/types";

export default function Ringkasan({ sensors = [] }: { sensors: Sensor[] }) {
  return (
    <AppLayout title="Ringkasan – AquaWatch">
      <h1>Kondisi air hari ini</h1>
      <p className="lead">Status tiap titik sensor, dari yang paling perlu diperhatikan.</p>

      <Gate sensors={sensors}>
        {(d) => (
          <>
            <ul className="tally">
              {ORDER.map((l) => (
                <li key={l}>
                  <StatusBadge level={l} />{" "}
                  <strong>{d.filter((s) => overall(latest(s)) === l).length}</strong> titik
                </li>
              ))}
            </ul>

            <div className="grid">
              {[...d]
                .sort((a, b) => rank(b) - rank(a))
                .map((s) => {
                  const lv = overall(latest(s));
                  return (
                    <Link key={s.id} href={`/sensor/${s.id}`} className={`card ${lv}`}>
                      <h2>{s.name}</h2>
                      <span className="muted">{s.area}</span>
                      <StatusBadge level={lv} />
                      <p>{LEVEL[lv].advice}</p>
                    </Link>
                  );
                })}
            </div>
          </>
        )}
      </Gate>

      <Link href="/lapor" className="btn primary">Lapor masalah air</Link>
    </AppLayout>
  );
}