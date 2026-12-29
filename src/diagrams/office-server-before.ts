import { architecture } from "../lib/diagram";

export default architecture({
  nodes: {
    warehouse1: {
      icon: "warehouse",
      at: [1, 1],
      label: { es: "Bodega 1", en: "Warehouse 1" },
    },
    warehouse2: {
      icon: "warehouse",
      at: [1, 3],
      label: { es: "Bodega 2", en: "Warehouse 2" },
    },
    server: {
      icon: "server",
      at: [2, 2],
      in: "office",
      main: true,
      label: { es: "Un solo servidor", en: "A single server" },
      note: [
        { es: "Aplicación", en: "App" },
        { es: "Base de datos", en: "Database" },
        { es: "Archivos", en: "Files" },
      ],
    },
    disk: {
      icon: "disk",
      at: [3, 2],
      in: "office",
      label: { es: "Disco de respaldo", en: "Backup disk" },
      note: { es: "Copia nocturna", en: "Nightly copy" },
    },
  },
  groups: { office: { es: "Oficina", en: "Office" } },
  links: [
    ["warehouse1", "server"],
    ["warehouse2", "server"],
    ["server", "disk", "copy"],
  ],
  caption: {
    lead: { es: "Hoy.", en: "Today." },
    text: {
      es: "Todo depende de un servidor, y el respaldo está conectado a él.",
      en: "Everything depends on one server, and the backup is plugged into it.",
    },
  },
  alt: {
    es: "Antes: dos bodegas usan un solo servidor en la oficina, con la aplicación, la base de datos y los archivos. El respaldo es un disco conectado a ese servidor.",
    en: "Before: two warehouses use a single server in the office, with the app, the database and the files. The backup is a disk plugged into that same server.",
  },
});
