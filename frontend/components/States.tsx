import type { ReactNode } from "react";
import { router } from "@inertiajs/react";
import type { Sensor } from "@/lib/types";

export function Gate({
  sensors,
  children,
}: {
  sensors?: Sensor[];
  children: (d: Sensor[]) => ReactNode;
}) {
  const isDemoError =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("demo") === "error";

  if (!sensors) {
    return (
      <div aria-busy="true" aria-live="polite">
        <p className="sr">Memuat data sensor...</p>
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton" />
        ))}
      </div>
    );
  }

  if (isDemoError) {
    return (
      <div className="note error" role="alert">
        <p>
          <strong>Data sensor gagal dimuat.</strong> Periksa koneksi internet, lalu coba lagi.
        </p>
        <button className="btn" onClick={() => router.reload()}>
          Muat ulang
        </button>
      </div>
    );
  }

  if (sensors.length === 0) {
    return (
      <div className="note">
        <p>
          <strong>Belum ada sensor.</strong> Data akan muncul setelah sensor pertama terpasang.
        </p>
      </div>
    );
  }

  return <>{children(sensors)}</>;
}