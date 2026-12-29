import { architecture } from "../lib/diagram";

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
      down: true,
      label: { es: "Bodega", en: "Warehouse" },
      note: { es: "Sin sistema", en: "System down" },
    },
    sales: {
      icon: "people",
      at: [1, 3],
      down: true,
      label: { es: "Vendedores", en: "Sales team" },
      note: { es: "Sin sistema", en: "System down" },
    },
    server: {
      icon: "server",
      at: [3, 2],
      down: true,
      label: { es: "Servidor", en: "Server" },
      note: { es: "en la oficina", en: "in the office" },
    },
  },
  links: [
    ["office", "server", "down"],
    ["warehouse", "server", "down"],
    ["sales", "server", "down"],
  ],
  caption: {
    lead: {
      es: "Con el servidor en la oficina.",
      en: "With the server in the office.",
    },
    text: {
      es: "Se va la luz ahí y se detienen todos, también los que sí tienen luz.",
      en: "The power goes out there and everyone stops, even the ones who do have power.",
    },
  },
  alt: {
    es: "Con el servidor en la oficina: la oficina se queda sin luz, el servidor se apaga y la bodega y los vendedores no pueden trabajar.",
    en: "With the server in the office: the office loses power, the server turns off and the warehouse and the sales team cannot work.",
  },
});
