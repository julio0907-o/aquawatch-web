import type { Level, ParamKey, Reading, Sensor } from "./types";

export const PARAMS: Record<
  ParamKey,
  { label: string; unit: string; help: string; level: (v: number) => Level }
> = {
  ph: {
    label: "pH",
    unit: "",
    help: "Tingkat keasaman air.",
    level: (v) => (v >= 6.5 && v <= 8.5 ? "aman" : v >= 6 && v <= 9 ? "waspada" : "bahaya"),
  },
  turbidity: {
    label: "Kekeruhan",
    unit: "NTU",
    help: "Seberapa keruh air.",
    level: (v) => (v <= 3 ? "aman" : v <= 25 ? "waspada" : "bahaya"),
  },
  tds: {
    label: "Zat terlarut (TDS)",
    unit: "mg/L",
    help: "Jumlah zat yang larut dalam air.",
    level: (v) => (v < 300 ? "aman" : v <= 600 ? "waspada" : "bahaya"),
  },
  do: {
    label: "Oksigen terlarut",
    unit: "mg/L",
    help: "Tanda air sehat bagi makhluk hidup.",
    level: (v) => (v >= 6 ? "aman" : v >= 4 ? "waspada" : "bahaya"),
  },
};

export const KEYS = Object.keys(PARAMS) as ParamKey[];

export const ORDER: Level[] = ["aman", "waspada", "bahaya"];

export const LEVEL: Record<Level, { text: string; icon: string; advice: string }> = {
  aman: { text: "Aman", icon: "✓", advice: "Air dalam kondisi baik." },
  waspada: {
    text: "Waspada",
    icon: "!",
    advice: "Ada indikator di luar batas ideal. Hindari minum langsung tanpa dimasak.",
  },
  bahaya: {
    text: "Bahaya",
    icon: "✕",
    advice: "Jangan gunakan untuk minum atau memasak. Laporkan jika ada tanda pencemaran.",
  },
};

export const overall = (r: Reading): Level =>
  KEYS.map((k) => PARAMS[k].level(r[k])) 
    .reduce<Level>(
      (terburuk, l) => (ORDER.indexOf(l) > ORDER.indexOf(terburuk) ? l : terburuk),
      "aman"
    );
    
export const causes = (r: Reading): string[] => {
  const lv = overall(r);
  if (lv === "aman") return []; 
  return KEYS.filter((k) => PARAMS[k].level(r[k]) === lv).map((k) => PARAMS[k].label);
};

export const latest = (s: Sensor) => s.series[s.series.length - 1];

export const rank = (s: Sensor) => ORDER.indexOf(overall(latest(s)));