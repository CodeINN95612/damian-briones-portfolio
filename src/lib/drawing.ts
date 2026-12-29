import type { ValidLanguage } from "../i18n/lang";

/** The strokes of the diagrams, taken from public/lines-bg.svg: a solid line with
    a dotted one beside it. */
export const flow = { "stroke-width": 3, stroke: "#49576a" };
export const dots = {
  "stroke-width": 1,
  stroke: "#54575f",
  "stroke-dasharray": "1 5",
};
/** A dashed outline or line: a copy of the data, or something nobody can explain. */
export const dashed = { "stroke-width": 2, "stroke-dasharray": "6 6" };

/** 1800 -> "$1.800" in Spanish and "$1,800" in English. */
export const money = (value: number, lang: ValidLanguage) =>
  `$${value.toLocaleString(lang === "es" ? "es-EC" : "en-US", { useGrouping: "always" })}`;
