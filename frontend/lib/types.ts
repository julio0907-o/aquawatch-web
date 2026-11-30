export type Level = "aman" | "waspada" | "bahaya";

export type ParamKey = "ph" | "turbidity" | "tds" | "do";

export type Reading = {
  day: string;
} & Record<ParamKey, number>;

export type Sensor = {
  id: string;
  name: string;
  area: string;
  x: number;
  y: number;
  series: Reading[];
};

export type Report = {
  id: string;
  sensorId: string;
  kind: string;
  text: string;
  at: string;
  status: "Diterima";
  name?: string;
  contact?: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
};