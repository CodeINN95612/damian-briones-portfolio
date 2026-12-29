import { architecture } from "../lib/diagram";

const offices = [1, 2, 3] as const;

export default architecture({
  nodes: {
    change: {
      icon: "app",
      at: [1, 2],
      label: { es: "Un cambio", en: "One change" },
    },
    ...Object.fromEntries(
      offices.flatMap((n) => [
        [
          `server${n}`,
          {
            icon: "server" as const,
            at: [2, n] as const,
            main: true,
            label: { es: `Servidor ${n}`, en: `Server ${n}` },
          },
        ],
        [
          `office${n}`,
          {
            icon: "office" as const,
            at: [3, n] as const,
            label: { es: `Oficina ${n}`, en: `Office ${n}` },
          },
        ],
      ]),
    ),
  },
  links: offices.flatMap((n) => [
    ["change", `server${n}`, "copy"] as const,
    [`office${n}`, `server${n}`] as const,
  ]),
  caption: {
    lead: { es: "Un servidor en cada oficina.", en: "One server in each office." },
    text: {
      es: "Cada cambio se sube tantas veces como servidores tengas.",
      en: "Each change is uploaded as many times as you have servers.",
    },
  },
  alt: {
    es: "Un servidor en cada oficina: tres oficinas, cada una con su propio servidor. Un solo cambio se tiene que subir a los tres.",
    en: "One server in each office: three offices, each with its own server. A single change has to be uploaded to all three.",
  },
});
