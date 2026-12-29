import { bars } from "../lib/diagram";

// The figures are the ones in the article.
export default bars({
  bars: [
    {
      label: { es: "Hace un año", en: "A year ago" },
      parts: [{ value: 900 }],
    },
    {
      label: { es: "Ahora", en: "Now" },
      parts: [{ value: 900 }, { value: 900, unknown: true }],
    },
  ],
  caption: {
    lead: { es: "Hoy.", en: "Today." },
    text: {
      es: "La factura se duplicó y nadie sabe decir por qué.",
      en: "The bill doubled and nobody can say why.",
    },
  },
  alt: {
    es: "Antes: hace un año la factura era de 900 dólares al mes y ahora es de 1.800. Nadie sabe explicar la diferencia.",
    en: "Before: a year ago the bill was 900 dollars a month and now it is 1,800. Nobody can explain the difference.",
  },
});
