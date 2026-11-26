import type { Instrument } from "@/types";

export const instruments: Instrument[] = [
  { name: "Digital Height Gauge", make: "Baker", range: "0–300 mm" },
  { name: "Bore Gauge", make: "Baker", range: "18–50 mm" },
  { name: "Bore Gauge", make: "HI-Mezar", range: "50–160 mm" },
  { name: "Micrometers", make: "Mitutoyo", range: "0–25, 25–50, 50–75 mm" },
  { name: "Micrometer", make: "Baker", range: "75–100 mm" },
  { name: "Dial Vernier", make: "Insize", range: "0–200 mm" },
  { name: "Dial Vernier", make: "Dasqua", range: "0–150 mm" },
  { name: "Digital Vernier", make: "HI-Mezar", range: "0–200 mm" },
  { name: "Lever Dial", make: "Dasqua", range: "0.01 mm" },
  { name: "Plunger Dial", make: "Baker", range: "0.010 mm" },
  { name: "Electronic Height Gauge", make: "Electronica Ultima-700", range: "0–700 mm" },
  { name: "Plug Gauges", make: "Swastik" },
  { name: "Thread Plug Gauges", make: "Baker" },
];

export const qualityPolicy: string[] = [
  "Total commitment to customer satisfaction",
  "Process improvement and cost reduction",
  "Continuous improvement",
  "Meeting regulatory and customer requirements",
  "Quality awareness and employee empowerment",
  "Continuous review of our quality management system in alignment with ISO 9001 standards",
];
