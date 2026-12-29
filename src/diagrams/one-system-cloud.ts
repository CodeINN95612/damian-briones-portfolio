import { architecture } from "../lib/diagram";

export default architecture({
  nodes: {
    change: {
      icon: "app",
      at: [1, 2],
      label: { es: "Un cambio", en: "One change" },
    },
    system: {
      icon: "cloud",
      at: [2, 2],
      main: true,
      label: { es: "Tu sistema", en: "Your system" },
      note: { es: "en la nube", en: "in the cloud" },
    },
    office1: {
      icon: "office",
      at: [3, 1],
      label: { es: "Oficina 1", en: "Office 1" },
    },
    office2: {
      icon: "office",
      at: [3, 2],
      label: { es: "Oficina 2", en: "Office 2" },
    },
    office3: {
      icon: "office",
      at: [3, 3],
      label: { es: "Oficina 3", en: "Office 3" },
    },
  },
  links: [
    ["change", "system", "copy"],
    ["office1", "system"],
    ["office2", "system"],
    ["office3", "system"],
  ],
  caption: {
    lead: { es: "Un solo sistema en la nube.", en: "One system in the cloud." },
    text: {
      es: "El cambio se sube una vez y les llega a todas las oficinas.",
      en: "The change is uploaded once and every office gets it.",
    },
  },
  alt: {
    es: "Un solo sistema en la nube: las tres oficinas entran al mismo sistema por internet, así que un cambio se sube una sola vez.",
    en: "One system in the cloud: the three offices use the same system over the internet, so a change is uploaded only once.",
  },
});
