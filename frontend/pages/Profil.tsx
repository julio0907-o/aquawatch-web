import { type FormEvent } from "react";
import { useForm, usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";

type SharedProps = {
  auth?: {
    user?: {
      id: number;
      name: string;
      email: string;
    } | null;
  };
  flash?: {
    success?: string;
  };
};

type ProfilProps = {
  stats: {
    totalReports: number;
    joinedAt: string;
  };
};

export default function Profil({ stats }: ProfilProps) {
  const { props } = usePage<SharedProps>();
  const user = props.auth?.user;

  const { data, setData, put, processing, errors, reset } = useForm({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "",
    password_confirmation: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    put("/profil", {
      preserveScroll: true,
      onSuccess: () => {
        reset("password", "password_confirmation");
      },
    });
  };

  const initial = (user?.name ?? "W").charAt(0).toUpperCase();

  return (
    <AppLayout title="Profil Akun — AquaWatch">
      <h1>Profil Akun</h1>
      <p className="lead">
        Kelola informasi identitas akun warga dan keamanan kata sandi Anda.
      </p>

      <div
        className="panel"
        style={{
          maxWidth: "560px",
          marginTop: "16px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          borderLeft: "6px solid var(--brand)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: "54px",
            height: "54px",
            borderRadius: "50%",
            background: "var(--brand)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.35rem",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {initial}
        </div>
        <div>
          <h2 style={{ margin: 0 }}>{user?.name}</h2>
          <span className="muted">{user?.email}</span>
          <p style={{ margin: "6px 0 0", fontSize: "0.9rem" }}>
            Status: <strong>Warga Terdaftar</strong> • Total laporan dikirim:{" "}
            <strong>{stats.totalReports} laporan</strong>
          </p>
        </div>
      </div>

      {props.flash?.success && (
        <div
          className="note ok"
          role="status"
          style={{ maxWidth: "560px", marginTop: "16px" }}
        >
          {props.flash.success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="formbox">
        <label htmlFor="profil-name">Nama Lengkap</label>
        <input
          id="profil-name"
          type="text"
          value={data.name}
          onChange={(e) => setData("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
          required
        />
        {errors.name && <p className="err">{errors.name}</p>}

        <label htmlFor="profil-email">Alamat Email</label>
        <input
          id="profil-email"
          type="email"
          value={data.email}
          onChange={(e) => setData("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
          required
        />
        {errors.email && <p className="err">{errors.email}</p>}

        <h2 className="gap" style={{ fontSize: "1.05rem" }}>
          Ubah Kata Sandi (Opsional)
        </h2>
        <p className="hint">
          Kosongkan kedua kolom di bawah ini jika tidak ingin mengganti kata sandi.
        </p>

        <label htmlFor="profil-password">Kata Sandi Baru</label>
        <input
          id="profil-password"
          type="password"
          value={data.password}
          onChange={(e) => setData("password", e.target.value)}
          placeholder="Minimal 8 karakter"
          aria-invalid={Boolean(errors.password)}
        />
        {errors.password && <p className="err">{errors.password}</p>}

        <label htmlFor="profil-password-confirm">Konfirmasi Kata Sandi Baru</label>
        <input
          id="profil-password-confirm"
          type="password"
          value={data.password_confirmation}
          onChange={(e) => setData("password_confirmation", e.target.value)}
          placeholder="Ulangi kata sandi baru"
        />

        <button
          type="submit"
          disabled={processing}
          className="btn primary"
          style={{ marginTop: "20px" }}
        >
          {processing ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </form>
    </AppLayout>
  );
}