import { Link, usePage } from "@inertiajs/react";
import Logo from "@/components/Logo";

function NavIcon({ name }: { name: string }) {
  const props = {
    className: "nav-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "ringkasan":
      return (
        <svg {...props}>
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case "peta":
      return (
        <svg {...props}>
          <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case "riwayat":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "lapor":
      return (
        <svg {...props}>
          <path d="M3 11v2a1 1 0 0 0 1 1h2l4 4v-12l-4 4H4a1 1 0 0 0-1 1Z" />
          <path d="M14 9.5a3.5 3.5 0 0 1 0 5" />
          <path d="M16.5 7a7 7 0 0 1 0 10" />
        </svg>
      );
    case "profil":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
  }
}

const LINKS = [
  { href: "/", label: "Ringkasan", icon: "ringkasan" },
  { href: "/peta", label: "Peta", icon: "peta" },
  { href: "/riwayat", label: "Riwayat", icon: "riwayat" },
  { href: "/lapor", label: "Lapor", icon: "lapor" },
  { href: "/notifikasi", label: "Notifikasi", icon: "notifikasi" },
];

export default function Nav() {
  const { url } = usePage();
  const isProfilActive = url.startsWith("/profil");

  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">
          <Logo />
          <span>AquaWatch</span>
        </div>

        <nav className="links" aria-label="Menu utama">
          {LINKS.map((item) => {
            const active =
              item.href === "/"
                ? url === "/"
                : url.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                <NavIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <Link
            href="/profil"
            className="nav-profile"
            aria-current={isProfilActive ? "page" : undefined}
          >
            <NavIcon name="profil" />
            <span>Profil</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}