import { useEffect, useState } from "react";
import { useForm } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import type { Report, Sensor } from "@/lib/types";

const KINDS = [
  "Air keruh",
  "Bau tidak sedap",
  "Warna tidak normal",
  "Ada limbah atau sampah",
  "Lainnya",
];

const MIN = 10;

const NAME_REQUIRED = true;
const CONTACT_REQUIRED = true;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v: string) => /^(\+62|62|0)8[0-9]{8,11}$/.test(v.replace(/[\s-]/g, ""));

type Errs = Partial<Record<"sensor" | "kind" | "text" | "name" | "contact", string>>;

export default function Lapor({
  sensors = [],
  reports = [],
}: {
  sensors: Sensor[];
  reports: Report[];
}) {
  const { data, setData, post, processing, errors, reset } = useForm({
    sensorId: "",
    kind: "",
    text: "",
    name: "",
    contact: "",
  });

  const [errs, setErrs] = useState<Errs>({});
  const [saved, setSaved] = useState<Report | null>(null);

  const count = data.text.trim().length;

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("sensor");
    if (s) setData("sensorId", s);
  }, [setData]);

  function submit(e: React.FormEvent) {
    e.preventDefault();

    const n = data.name.trim();
    const c = data.contact.trim();
    const next: Errs = {};
    if (!data.sensorId) next.sensor = "Pilih titik sensor terdekat.";
    if (!data.kind) next.kind = "Pilih jenis masalah.";
    if (count < MIN) next.text = `Jelaskan masalah minimal ${MIN} karakter (sekarang ${count}).`;

    if (!n) {
      if (NAME_REQUIRED) next.name = "Isi nama Anda agar petugas tahu siapa pelapornya.";
    } else if (n.length < 3) {
      next.name = "Nama minimal 3 karakter.";
    }

    if (!c) {
      if (CONTACT_REQUIRED) next.contact = "Isi nomor HP atau email agar petugas bisa menghubungi Anda.";
    } else if (!isEmail(c) && !isPhone(c)) {
      next.contact = "Isi nomor HP (contoh 08123456789) atau email yang benar.";
    }
    setErrs(next);

    if (Object.keys(next).length) return;

    post("/lapor", {
      preserveScroll: true,
      onSuccess: (page) => {
        const latest = (page.props as { reports?: Report[] }).reports?.[0];
        if (latest) setSaved(latest);
        reset("kind", "text");
      },
    });
  }

  const sensorErr = errs.sensor || errors.sensorId;
  const kindErr = errs.kind || errors.kind;
  const textErr = errs.text || errors.text;
  const nameErr = errs.name || errors.name;
  const contactErr = errs.contact || errors.contact;

  return (
    <AppLayout title="Lapor – AquaWatch">
      <h1>Lapor masalah air</h1>
      <p className="lead">Laporan Anda membantu petugas memeriksa titik yang bermasalah.</p>
      <div
  className="panel"
  style={{
    maxWidth: "560px",
    marginTop: "16px",
    borderLeft: "6px solid var(--brand)",
  }}
>
  <h2 style={{ fontSize: "1rem", marginBottom: "4px" }}>
    Kontak Darurat &amp; Jam Layanan Petugas
  </h2>
  <p style={{ margin: "4px 0", fontSize: "0.95rem" }}>
    Untuk kondisi darurat pencemaran berat atau saluran jebol, hubungi Posko
    Siaga Air di <strong>0812-3456-7890</strong> atau WhatsApp{" "}
    <strong>0812-9876-5432</strong>.
  </p>
  <span className="muted">
    Jam operasional verifikasi laporan warga: Senin – Minggu, pukul 07.00 – 21.00 WIB.
  </span>
</div>

      {saved && (
        <div className="note ok" role="status">
          <strong>Laporan {saved.id} terkirim</strong> atas nama {saved.name}.{" "}
          {saved.contact
            ? "Petugas dapat menghubungi Anda lewat kontak yang dicantumkan."
            : "Anda tidak mencantumkan kontak, jadi petugas tidak dapat menghubungi Anda."}{" "}
          Pantau tindak lanjutnya di halaman Notifikasi.
        </div>
      )}

      <form className="formbox" onSubmit={submit} noValidate>
        {NAME_REQUIRED && CONTACT_REQUIRED && (
          <p className="hint">Semua kolom wajib diisi agar laporan dapat ditindaklanjuti.</p>
        )}

        <label htmlFor="sensor">Titik sensor terdekat</label>
        <select
          id="sensor"
          value={data.sensorId}
          onChange={(e) => setData("sensorId", e.target.value)}
          aria-invalid={!!sensorErr}
          aria-describedby={sensorErr ? "e-sensor" : undefined}
        >
          <option value="">Pilih titik…</option>
          {sensors.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {sensorErr && <p className="err" id="e-sensor">{sensorErr}</p>}

        <label htmlFor="kind">Jenis masalah</label>
        <select
          id="kind"
          value={data.kind}
          onChange={(e) => setData("kind", e.target.value)}
          aria-invalid={!!kindErr}
          aria-describedby={kindErr ? "e-kind" : undefined}
        >
          <option value="">Pilih jenis…</option>
          {KINDS.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
        {kindErr && <p className="err" id="e-kind">{kindErr}</p>}

        <label htmlFor="text">Ceritakan apa yang Anda lihat</label>
        <textarea
          id="text"
          rows={4}
          value={data.text}
          onChange={(e) => setData("text", e.target.value)}
          aria-invalid={!!textErr}
          aria-describedby={textErr ? "h-text e-text" : "h-text"}
        />
        <p className={`hint${count >= MIN ? " ok" : ""}`} id="h-text">
          {count}/{MIN} karakter{count >= MIN ? " ✓ cukup" : ", minimal " + MIN}
        </p>
        {textErr && <p className="err" id="e-text">{textErr}</p>}

        <label htmlFor="name">Nama pelapor {NAME_REQUIRED ? "" : "(boleh dikosongkan)"}</label>
        <input
          id="name"
          type="text"
          value={data.name}
          maxLength={40}
          autoComplete="name"
          onChange={(e) => setData("name", e.target.value)}
          aria-invalid={!!nameErr}
          aria-describedby={nameErr ? "h-name e-name" : "h-name"}
        />
        <p className="hint" id="h-name">
          {NAME_REQUIRED
            ? "Nama dipakai petugas saat menindaklanjuti laporan."
            : "Jika dikosongkan, laporan tercatat sebagai Anonim."}
        </p>
        {nameErr && <p className="err" id="e-name">{nameErr}</p>}

        <label htmlFor="contact">
          Kontak yang bisa dihubungi {CONTACT_REQUIRED ? "" : "(boleh dikosongkan)"}
        </label>
        <input
          id="contact"
          type="text"
          value={data.contact}
          maxLength={60}
          placeholder="Nomor HP atau email"
          onChange={(e) => setData("contact", e.target.value)}
          aria-invalid={!!contactErr}
          aria-describedby={contactErr ? "h-contact e-contact" : "h-contact"}
        />
        <p className="hint" id="h-contact">
          Nomor HP atau email. Hanya dipakai petugas untuk menanyakan detail laporan ini.
        </p>
        {contactErr && <p className="err" id="e-contact">{contactErr}</p>}

        <button type="submit" className="btn primary" disabled={processing}>
          {processing ? "Mengirim..." : "Kirim laporan"}
        </button>
      </form>

      <h2 className="gap">Laporan saya</h2>
      {reports.length === 0 ? (
        <div className="note">
          <p>Belum ada laporan. Laporan yang Anda kirim akan muncul di sini.</p>
        </div>
      ) : (
        <ul className="list">
          {reports.map((r) => (
            <li key={r.id}>
              <strong>
                {r.id} · {r.kind}
              </strong>
              <span className="muted">
                {sensors.find((s) => s.id === r.sensorId)?.name} · {r.at} · {r.status}
              </span>
              <span className="muted">Pelapor: {r.name || "Anonim"}</span>
              <span className="muted">Kontak: {r.contact || "tidak dicantumkan"}</span>
            </li>
          ))}
        </ul>
      )}
    </AppLayout>
  );
}