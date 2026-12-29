# Diagrams

A diagram is one file in `src/diagrams/`, and its file name is its name. Use it by
name anywhere: in a page, in an article (`.mdx`), or under a case on the home page
(`card.diagrams`). `pnpm build` checks every one, and stops with the reason when a
text, an icon or a box is missing, when a line crosses a box, or when something
does not fit.

```mdx
<Diagram name="office-server-after" />

<BeforeAfter>
  <Diagram name="office-server-before" />
  <Diagram name="office-server-after" />
</BeforeAfter>
```

Articles don't import anything: `Diagram` and `BeforeAfter` are already there. A
`.md` article has to be renamed to `.mdx` first, in both languages. In MDX, `{` and
`<` in the text are code, so write them inside backticks.

## Which type

- **What connects to what:** `architecture()`.
- **Amounts of money:** `bars()`, one to three bars drawn to scale.
- **Anything else:** an `.astro` file, drawn by hand inside `Figure.astro` (see
  `aws-bill-after.astro`). Don't add a new type until a second diagram needs it.

## Architecture

```ts
import { architecture } from "../lib/diagram";

export default architecture({
  nodes: {
    office: { icon: "office", at: [1, 1], label: { es: "Oficina", en: "Office" } },
    app: { icon: "ec2", at: [2, 1], in: "aws", label: { es: "Aplicación", en: "App" } },
  },
  groups: { aws: { es: "AWS", en: "AWS" } },
  links: [["office", "app"]],
  caption: { lead: { es: "…", en: "…" }, text: { es: "…", en: "…" } },
  alt: { es: "…", en: "…" },
});
```

- `at` is `[column, row]`, from 1. Halves are fine. The lines, the groups and the
  distance between rows are worked out from there.
- Up to three columns looks the same everywhere. Four or five turn on their side on
  a phone, and then three rows is the maximum.
- `note` goes under the label in small text. An AWS service shows its name there
  unless you set one. `main` fills the box everything depends on; `down` is for
  something that is not working.
- The third item of a link is `"copy"` (dashed, with an arrow: a copy of the data)
  or `"down"` (cut). Leave it out when someone or something uses it.
- Groups can't go inside other groups.

## Bars

```ts
bars({
  bars: [
    { label: { es: "…", en: "…" }, parts: [{ value: 900 }, { value: 900, unknown: true }] },
  ],
  alt: { es: "…", en: "…" },
});
```

`parts` go from the bottom up, in dollars. A part can have a `label`, and `unknown`
draws it dashed. Only real figures, with their source in the article, or the ones of
an example scenario.

## Icons

- **AWS services** are the official files in `src/assets/aws/`. Never recolour, crop
  or redraw them, and only use them inside a diagram. To add one, copy its 48px SVG
  from the [AWS package](https://aws.amazon.com/architecture/icons/) and add its name
  to `src/lib/aws.ts`.
- **Everything else** (an office, a server, people) is a line icon from
  `src/lib/icons.ts`.
- `/nube` is for people who don't know AWS, so its diagrams only use line icons.

## Texts

- They live in the diagram file, not in `ui.ts`, always in both languages and in my
  voice.
- The label says what the thing is for ("Base de datos"); the AWS name is the note.
- `alt` tells what the drawing shows in one to three sentences. It is all a screen
  reader gets, so it can't depend on the caption.
