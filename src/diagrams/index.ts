import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import { validate, type Architecture, type Bars } from "../lib/diagram";

/**
 * Every diagram by name, which is its file name. A `.ts` file describes an
 * architecture or a bar chart; an `.astro` file is a one-off drawn by hand. All of
 * them are checked here, so a mistake stops the build even if no page uses it.
 */
const byName = <T>(files: Record<string, T>) =>
  Object.fromEntries(
    Object.entries(files).map(([path, file]) => [
      path.replace(/^\.\/|\.\w+$/g, ""),
      file,
    ]),
  );

const described = byName(
  import.meta.glob<Architecture | Bars>(["./*.ts", "!./index.ts"], {
    import: "default",
    eager: true,
  }),
);
const drawn = byName(
  import.meta.glob<AstroComponentFactory>("./*.astro", {
    import: "default",
    eager: true,
  }),
);

for (const [name, diagram] of Object.entries(described)) validate(name, diagram);

export function getDiagram(name: string) {
  if (described[name]) return { diagram: described[name] };
  if (drawn[name]) return { Drawing: drawn[name] };
  const names = Object.keys({ ...described, ...drawn }).join(", ");
  throw new Error(`There is no diagram "${name}". There are: ${names}.`);
}
