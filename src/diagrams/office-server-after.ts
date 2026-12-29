import { architecture } from "../lib/diagram";

// The daily copy is in S3 because that is what the article says.
export default architecture({
  nodes: {
    office: {
      icon: "office",
      at: [1, 1],
      label: { es: "Oficina", en: "Office" },
    },
    warehouse1: {
      icon: "warehouse",
      at: [1, 2],
      label: { es: "Bodega 1", en: "Warehouse 1" },
    },
    warehouse2: {
      icon: "warehouse",
      at: [1, 3],
      label: { es: "Bodega 2", en: "Warehouse 2" },
    },
    app: {
      icon: "ec2",
      at: [2, 2],
      in: "aws",
      label: { es: "Aplicación", en: "App" },
    },
    database: {
      icon: "rds",
      at: [3, 1],
      in: "aws",
      label: { es: "Base de datos", en: "Database" },
    },
    copy: {
      icon: "s3",
      at: [3, 2],
      in: "aws",
      label: { es: "Copia diaria", en: "Daily copy" },
    },
    files: {
      icon: "s3",
      at: [3, 3],
      in: "aws",
      label: { es: "Archivos", en: "Files" },
    },
  },
  groups: { aws: { es: "AWS", en: "AWS" } },
  links: [
    ["office", "app"],
    ["warehouse1", "app"],
    ["warehouse2", "app"],
    ["app", "database"],
    ["app", "files"],
    ["database", "copy", "copy"],
    ["files", "copy", "copy"],
  ],
  caption: {
    lead: { es: "Después.", en: "After." },
    text: {
      es: "Cada parte va por separado y las copias están fuera de la oficina.",
      en: "Each part runs on its own and the copies are outside the office.",
    },
  },
  alt: {
    es: "Después: la oficina y las dos bodegas usan la aplicación en AWS. La base de datos y los archivos están separados y se copian cada día.",
    en: "After: the office and the two warehouses use the app on AWS. The database and the files are separate, and both are copied every day.",
  },
});
