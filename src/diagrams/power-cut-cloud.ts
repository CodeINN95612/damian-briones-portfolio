import { architecture } from "../lib/diagram";

// The office stops here too, on purpose: the cloud does not bring the power back.
export default architecture({
  nodes: {
    office: {
      icon: "office",
      at: [1, 1],
      down: true,
      label: { es: "Oficina", en: "Office" },
      note: { es: "Sin luz", en: "No power" },
    },
    warehouse: {
      icon: "warehouse",
      at: [1, 2],
      label: { es: "Bodega", en: "Warehouse" },
      note: { es: "Trabajando", en: "Working" },
    },
    sales: {
      icon: "people",
      at: [1, 3],
      label: { es: "Vendedores", en: "Sales team" },
      note: { es: "Trabajando", en: "Working" },
    },
    system: {
      icon: "cloud",
      at: [3, 2],
      main: true,
      label: { es: "Tu sistema", en: "Your system" },
      note: { es: "en la nube", en: "in the cloud" },
    },
  },
  links: [
    ["office", "system", "down"],
    ["warehouse", "system"],
    ["sales", "system"],
  ],
  caption: {
    lead: {
      es: "Con el sistema en la nube.",
      en: "With the system in the cloud.",
    },
    text: {
      es: "Los demás siguen si tienen luz e internet. La oficina sigue sin luz: ahí ayuda una laptop cargada y los datos del celular.",
      en: "The others keep going if they have power and internet. The office still has no power: a charged laptop and mobile data help there.",
    },
  },
  alt: {
    es: "Con el sistema en la nube: la oficina se queda sin luz, pero la bodega y los vendedores siguen trabajando.",
    en: "With the system in the cloud: the office loses power, but the warehouse and the sales team keep working.",
  },
});
