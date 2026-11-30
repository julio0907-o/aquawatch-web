import { useState, type FormEvent } from "react";
import { Head, useForm } from "@inertiajs/react";
import Logo from "@/components/Logo";

export default function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");

  const { data, setData, post, processing, errors, clearErrors } = useForm({
    name: "",
    email: "warga@aquawatch.id",
    password: "password123",
  });

  const switchMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    clearErrors();
    if (nextMode === "login") {
      setData({
        name: "",
        email: "warga@aquawatch.id",
        password: "password123",
      });
    } else {
      setData({
        name: "",
        email: "",
        password: "",
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    post(mode === "login" ? "/login" : "/register");
  };

  return (
    <>
      <Head title={mode === "login" ? "Masuk — AquaWatch" : "Daftar — AquaWatch"} />

      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 16px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "440px",
            background: "var(--panel)",
            border: "1px solid var(--line)",
            borderRadius: "16px",
            padding: "32px 28px",
            boxShadow: "0 4px 20px rgba(10, 37, 64, 0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "8px",
            }}
          >
            <Logo />
            <h1 style={{ fontSize: "1.5rem", margin: 0 }}>AquaWatch</h1>
          </div>

          <p className="lead" style={{ marginBottom: "20px", fontSize: "0.95rem" }}>
            {mode === "login"
              ? "Masuk untuk memantau kualitas air dan mengirim laporan."
              : "Buat akun baru untuk mulai memantau dan melapor kondisi air."}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <button
              type="button"
              onClick={() => switchMode("login")}
              style={{
                minHeight: "44px",
                borderRadius: "10px",
                fontWeight: 700,
                cursor: "pointer",
                border: mode === "login" ? "2px solid var(--brand)" : "1px solid var(--line)",
                background: mode === "login" ? "var(--brand)" : "var(--panel)",
                color: mode === "login" ? "#fff" : "var(--ink)",
              }}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => switchMode("register")}
              style={{
                minHeight: "44px",
                borderRadius: "10px",
                fontWeight: 700,
                cursor: "pointer",
                border: mode === "register" ? "2px solid var(--brand)" : "1px solid var(--line)",
                background: mode === "register" ? "var(--brand)" : "var(--panel)",
                color: mode === "register" ? "#fff" : "var(--ink)",
              }}
            >
              Daftar Akun
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === "register" && (
              <div>
                <label htmlFor="name" style={{ marginTop: 0 }}>
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  type="text"
                  value={data.name}
                  onChange={(e) => setData("name", e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  aria-invalid={Boolean(errors.name)}
                  required
                />
                {errors.name && <p className="err">{errors.name}</p>}
              </div>
            )}

            <div>
              <label htmlFor="email" style={{ marginTop: mode === "login" ? 0 : "16px" }}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                placeholder="nama@email.com"
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email && <p className="err">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password">Kata Sandi</label>
              <input
                id="password"
                type="password"
                value={data.password}
                onChange={(e) => setData("password", e.target.value)}
                placeholder="Minimal 8 karakter"
                aria-invalid={Boolean(errors.password)}
                required
              />
              {errors.password && <p className="err">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={processing}
              className="btn primary"
              style={{
                width: "100%",
                justifyContent: "center",
                borderRadius: "10px",
                minHeight: "46px",
                marginTop: "22px",
              }}
            >
              {processing
                ? "Memproses..."
                : mode === "login"
                ? "Masuk ke AquaWatch"
                : "Daftar & Masuk"}
            </button>
          </form>

          {mode === "login" && (
            <p className="muted" style={{ marginTop: "16px", fontSize: "0.85rem" }}>
              Akun uji coba: <strong>warga@aquawatch.id</strong> /{" "}
              <strong>password123</strong>
            </p>
          )}
        </div>
      </div>
    </>
  );
}