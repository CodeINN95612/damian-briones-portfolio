import { bars } from "../lib/diagram";

// Five years, before taxes, rounded to hundreds. Prices from December 28, 2026:
// Office, 4,697:
//   Dell T160 at 1700digital.com, 4,240.05 with 15% IVA = 3,687 without it.
//   UPS APC BR1500 at the same store, 399.05 with IVA = 347.
//   Electricity: 85 W all day = 62 kWh a month at 0.104 (commercial rate in Quito,
//   ARCONEL-009/26) = 387. Backup: 200 GB in S3 Standard at 0.023 = 276.
// AWS (Virginia, Linux): t3.xlarge, 200 GB of gp3 at 0.08, one 200 GB snapshot at
//   0.05 and a public IPv4 at 0.005 an hour, 730 hours a month.
//   3-year Compute Savings Plan, no upfront, 0.0826 an hour: 89.95 a month, 5,397.
//   On demand, 0.1664 an hour: 151.12 a month, 9,067.
export default bars({
  bars: [
    {
      label: { es: "En la oficina", en: "In the office" },
      parts: [{ value: 4700 }],
    },
    {
      label: { es: "AWS, compromiso de 3 años", en: "AWS, 3-year commitment" },
      parts: [{ value: 5400 }],
    },
    {
      label: { es: "AWS, sin compromiso", en: "AWS, no commitment" },
      parts: [{ value: 9100 }],
    },
  ],
  caption: {
    lead: { es: "Cinco años, sin impuestos.", en: "Five years, before taxes." },
    text: {
      es: "La oficina incluye el equipo, una batería, la luz y una copia de los datos.",
      en: "The office includes the machine, a battery, electricity and a copy of the data.",
    },
  },
  alt: {
    es: "Costo aproximado en cinco años, sin impuestos: 4.700 dólares por un servidor en la oficina, 5.400 por uno parecido en AWS con un compromiso de tres años y 9.100 en AWS sin compromiso.",
    en: "Approximate cost in five years, before taxes: 4,700 dollars for a server in the office, 5,400 for a similar one on AWS with a three-year commitment, and 9,100 on AWS without a commitment.",
  },
});
