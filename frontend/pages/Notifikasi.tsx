import AppLayout from "@/layouts/AppLayout";
import { Gate } from "@/components/States";
import StatusBadge from "@/components/StatusBadge";
import { LEVEL, latest, overall, rank } from "@/lib/status";
import type { Report, Sensor } from "@/lib/types";

export default function Notifikasi({
  sensors = [],
  reports = [],
}: {
  sensors: Sensor[];
  reports: Report[];
}) {
  return (
    <AppLayout title="Notifikasi – AquaWatch">
      <h1>Notifikasi</h1>

      <h2>Peringatan kualitas air</h2>
      <Gate sensors={sensors}>
        {(d) => {
          const alerts = d.filter((s) => rank(s) > 0).sort((a, b) => rank(b) - rank(a));

          if (!alerts.length)
            return (
              <div className="note">
                <p>Tidak ada peringatan. Semua titik berstatus aman.</p>
              </div>
            );

          return (
            <ul className="list">
              {alerts.map((s) => {
                const lv = overall(latest(s));
                return (
                  <li key={s.id}>
                    <StatusBadge level={lv} /> <strong>{s.name}</strong>
                    <span className="muted">{LEVEL[lv].advice}</span>
                  </li>
                );
              })}
            </ul>
          );
        }}
      </Gate>

      <h2 className="gap">Tindak lanjut laporan</h2>
      {reports.length === 0 ? (
        <div className="note">
          <p>Belum ada laporan yang perlu dipantau.</p>
        </div>
      ) : (
        <ul className="list">
          {reports.map((r) => (
            <li key={r.id}>
              <strong>
                {r.id}: {r.status}
              </strong>
              <span className="muted">
                {r.kind} di {sensors.find((s) => s.id === r.sensorId)?.name}
              </span>
            </li>
          ))}
        </ul>
      )}
    </AppLayout>
  );
}