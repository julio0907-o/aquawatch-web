import { useState } from "react";
import { Link } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { Gate } from "@/components/States";
import StatusBadge from "@/components/StatusBadge";
import Trend from "@/components/Trend";
import { KEYS, LEVEL, PARAMS, latest, overall } from "@/lib/status";
import type { ParamKey, Sensor } from "@/lib/types";

export default function SensorDetail({
  sensor,
  sensors = [],
}: {
  sensor?: Sensor;
  sensors?: Sensor[];
}) {
  const [k, setK] = useState<ParamKey>("turbidity");

  return (
    <AppLayout title={sensor ? `${sensor.name} – AquaWatch` : "Detail Sensor – AquaWatch"}>
      <Gate sensors={sensors}>
        {() => {
          if (!sensor) {
            return (
              <div className="note">
                <p>
                  <strong>Sensor tidak ditemukan.</strong> Pilih titik lain dari peta.
                </p>
                <Link href="/peta" className="btn">Kembali ke peta</Link>
              </div>
            );
          }

          const r = latest(sensor);
          const lv = overall(r);

          return (
            <>
              <Link href="/peta" className="back">← Kembali ke peta</Link>
              <h1>{sensor.name}</h1>
              <span className="muted">{sensor.area}</span>

              <div className={`hero ${lv}`}>
                <StatusBadge level={lv} />
                <p>{LEVEL[lv].advice}</p>
              </div>

              <ul className="params">
                {KEYS.map((key) => (
                  <li key={key}>
                    <div>
                      <strong>{PARAMS[key].label}</strong>
                      <span className="muted">{PARAMS[key].help}</span>
                    </div>
                    <div className="val">
                      {r[key]} {PARAMS[key].unit}
                    </div>
                    <StatusBadge level={PARAMS[key].level(r[key])} />
                  </li>
                ))}
              </ul>

              <h2>Tren 7 hari</h2>
              <div className="tabs" role="group" aria-label="Pilih indikator">
                {KEYS.map((key) => (
                  <button
                    key={key}
                    className="chip"
                    aria-pressed={k === key}
                    onClick={() => setK(key)}
                  >
                    {PARAMS[key].label}
                  </button>
                ))}
              </div>
              <Trend series={sensor.series} k={k} />

              <Link className="btn primary" href={`/lapor?sensor=${sensor.id}`}>
                Lapor masalah di titik ini
              </Link>
            </>
          );
        }}
      </Gate>
    </AppLayout>
  );
}