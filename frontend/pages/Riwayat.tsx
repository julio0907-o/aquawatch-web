import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { Gate } from "@/components/States";
import StatusBadge from "@/components/StatusBadge";
import { KEYS, LEVEL, PARAMS, overall } from "@/lib/status";
import type { Sensor } from "@/lib/types";

export default function Riwayat({ sensors = [] }: { sensors: Sensor[] }) {
  const [sid, setSid] = useState("");

  return (
    <AppLayout title="Riwayat – AquaWatch">
      <h1>Riwayat bacaan</h1>

      <Gate sensors={sensors}>
        {(d) => {
          const s = d.find((x) => x.id === sid) ?? d[0];

          return (
            <>
              <label htmlFor="sn">Titik sensor</label>
              <select id="sn" value={s.id} onChange={(e) => setSid(e.target.value)}>
                {d.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>

              <div className="scroll">
                <table>
                  <caption>Bacaan 7 hari terakhir, terbaru di atas</caption>
                  <thead>
                    <tr>
                      <th scope="col">Hari</th>
                      {KEYS.map((k) => (
                        <th scope="col" key={k}>
                          {PARAMS[k].label}
                          {PARAMS[k].unit && ` (${PARAMS[k].unit})`}
                        </th>
                      ))}
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...s.series].reverse().map((r) => (
                      <tr key={r.day}>
                        <th scope="row">{r.day}</th>
                        {KEYS.map((k) => {
                          const lv = PARAMS[k].level(r[k]);
                          return (
                            <td key={k} className={lv === "aman" ? undefined : `v-${lv}`}>
                              {r[k]}
                              {lv !== "aman" && <span className="sr"> ({LEVEL[lv].text})</span>}
                            </td>
                          );
                        })}
                        <td>
                          <StatusBadge level={overall(r)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          );
        }}
      </Gate>
    </AppLayout>
  );
}