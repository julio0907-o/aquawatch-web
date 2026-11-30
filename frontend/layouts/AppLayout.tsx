import type { ReactNode } from "react";
import { Head, router, usePage } from "@inertiajs/react";
import Nav from "@/components/Nav";

type SharedProps = {
  auth?: {
    user?: {
      id: number;
      name: string;
      email: string;
    } | null;
  };
};

export default function AppLayout({
  title = "AquaWatch",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  const { props } = usePage<SharedProps>();
  const user = props.auth?.user;

  const handleLogout = () => {
    router.post("/logout");
  };

  return (
    <>
      <Head title={title} />
      <a href="#isi" className="skip">
        Lewati ke konten
      </a>
      <Nav />
      <main id="isi">
        {user && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "0.75rem",
            }}
          >
            <span className="muted" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
              {user.name}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="btn"
              style={{
                minHeight: "34px",
                padding: "0.3rem 0.85rem",
                fontSize: "0.85rem",
                marginTop: 0,
              }}
            >
              Keluar
            </button>
          </div>
        )}
        {children}
      </main>
    </>
  );
}