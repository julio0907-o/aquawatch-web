// Logo AquaWatch: tetesan air dengan lambang sinyal sensor di dalamnya
export default function Logo({
  size = 32,
  drop = "#7FC4F0", // warna tetesan
  mark = "#0A2F5C", // warna titik dan garis sinyal
}: {
  size?: number;
  drop?: string;
  mark?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {/* Tetesan air */}
      <path d="M16 3C16 3 7 13.5 7 20a9 9 0 0 0 18 0c0-6.5-9-17-9-17z" fill={drop} />
      {/* Titik sensor */}
      <circle cx="16" cy="22" r="1.8" fill={mark} />
      {/* Dua garis sinyal: kecil dan besar */}
      <path d="M12.5 22a3.5 3.5 0 0 1 7 0" fill="none" stroke={mark} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.8 22a6.2 6.2 0 0 1 12.4 0" fill="none" stroke={mark} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}