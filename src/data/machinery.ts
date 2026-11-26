import type { Machine } from "@/types";

const v = (n: number, make: string, capacity: string): Machine => ({
  id: `vmc-${n}`, name: `VMC ${n}`, make, capacity, qty: 1, image: `/images/machinery/vmc-${n}.jpg`,
});

export const machinery: Machine[] = [
  v(1, "YANG (FANUC)", "X1200 × Y510 × Z510"),
  v(2, "MACPOWER V900 (MITSUBISHI)", "X900 × Y550 × Z550"),
  v(3, "COSMOS CVM 800 (MITSUBISHI)", "X800 × Y500 × Z500"),
  v(4, "MACPOWER PRO 500 (MITSUBISHI)", "X500 × Y400 × Z400"),
  v(5, "COSMOS CVM 540 (MITSUBISHI)", "X550 × Y500 × Z500"),
  v(6, "BFW BMV 60+ TC24 (MITSUBISHI)", "X1050 × Y610 × Z610"),
  v(7, "COSMOS CVM 800 (MITSUBISHI)", "X800 × Y500 × Z500"),
  v(8, "COSMOS CVM 800 (MITSUBISHI)", "X800 × Y500 × Z500"),
  v(9, "COSMOS CVM 800 (MITSUBISHI)", "X800 × Y500 × Z500"),
];

export const additionalEquipment: Machine[] = [
  { id: "edm", name: "Wirecut EDM", make: "Electronica", qty: 1, image: "/images/machinery/wirecut-edm.jpg" },
  { id: "tap", name: "Tapping Machine", make: "—", qty: 1, image: "/images/machinery/tapping.jpg" },
  { id: "laser", name: "Laser Marking Machine", make: "Gravity", capacity: "20 W", qty: 1, image: "/images/machinery/laser-marking.jpg" },
];
