/**
 * Design tokens for the apothecary theme.
 * Import these wherever a raw hex is needed (icon fills, SVGs, inline styles).
 */
export const COLORS = {
  paper: "#F7F3EC",
  paperLight: "#FBF8F1",
  paperMuted: "#EFE9DA",
  tan: "#E8DFC8",
  green: "#1F3D2B",
  greenDark: "#16291D",
  terracotta: "#C75D3A",
  terracottaDark: "#A8472C",
  sage: "#5B8A6E",
};

export const NAV_LINKS = ["Services", "How it works", "Reviews", "Locations"];

export const LOCATIONS = [
  { name: "Meridian — Fillmore", addr: "412 Fillmore St", hrs: "8am–10pm" },
  { name: "Meridian — Riverside", addr: "88 Riverside Ave", hrs: "8am–9pm" },
  { name: "Meridian — Park Row", addr: "1290 Park Row", hrs: "7am–10pm" },
];

export const REVIEWS = [
  {
    quote:
      "They called my old pharmacy and handled the whole transfer. I didn't lift a finger.",
    name: "Dana R.",
    tag: "Refill customer · 3 yrs",
  },
  {
    quote:
      "Delivery showed up before I even finished my appointment. Genuinely faster than the chain down the street.",
    name: "Marcus T.",
    tag: "Delivery customer",
  },
  {
    quote:
      "Asked the pharmacist about an interaction at 9pm on a Sunday and got a real answer in two minutes.",
    name: "Priya K.",
    tag: "Consult customer",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    title: "Tell us where you fill now",
    desc: "Give us your current pharmacy's name and your date of birth — that's it.",
  },
  {
    title: "We call them for you",
    desc: "Our pharmacist requests the transfer directly. You don't have to speak to anyone else.",
  },
  {
    title: "Pick up or get it delivered",
    desc: "We text you the moment it's ready, usually the same day.",
  },
];
