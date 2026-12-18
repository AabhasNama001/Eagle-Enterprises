import type { NavItem } from "@/types";

export const SITE = {
  name: "Eagle Enterprises",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Eagle Enterprises | Precision Engineering & CNC Manufacturing in Pune",
  description:
    "Eagle Enterprises provides precision CNC/VMC machining, wire-cut EDM, engineering works, product development and industrial automation solutions in Pune, India.",
  phones: [
    { display: "+91 77220 18756", tel: "+917722018756", wa: "917722018756" },
    { display: "+91 98604 25448", tel: "+919860425448", wa: "919860425448" },
  ],
  email: "eagleentp1118@gmail.com",
  address: "S.No. 31/23, Near Wadekar Industries, Dhayari, Pune, Maharashtra – 411041, India.",
} as const;

export const NAV: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Industries", href: "#industries" },
  { label: "Quality", href: "#quality" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const WA_MESSAGE =
  "Hello Eagle Enterprises, I would like to enquire about your engineering and manufacturing services. Please share more details.";
