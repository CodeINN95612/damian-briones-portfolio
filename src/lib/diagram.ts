import type { ValidLanguage } from "../i18n/lang";
import { awsServices, isAwsService, type AwsService } from "./aws";
import { icons, type IconName } from "./icons";

/**
 * The diagrams in `src/diagrams/`: what goes in one (the types), and where each
 * piece ends up (`layout`). `Diagram.astro` only draws the result.
 *
 * Mistakes throw, so they stop the build instead of reaching the page.
 */

/** Every text is in both languages. */
export type Text = Record<ValidLanguage, string>;

interface Described {
  /** What a screen reader says instead of the drawing. */
  alt: Text;
  /** Below the drawing. `lead` is in bold and opens the sentence. */
  caption?: { lead?: Text; text: Text };
}

export interface DiagramNode {
  /** An AWS service (`aws.ts`) or a line icon (`icons.ts`). */
  icon: AwsService | IconName;
  /** Column and row, from 1. Halves are fine: [2, 1.5]. */
  at: readonly [column: number, row: number];
  label: Text;
  /** Smaller lines under the label. An AWS service says its name by default. */
  note?: Text | readonly Text[];
  /** The key of the group it is inside. */
  in?: string;
  /** What everything depends on: a filled box. Line icons only. */
  main?: boolean;
  /** It is not working. */
  down?: boolean;
}

/** `use`: someone or something uses it. `copy`: a copy of the data, with an arrow.
    `down`: a connection that is cut. */
export type LinkKind = "use" | "copy" | "down";
export type DiagramLink<Key extends string = string> = readonly [
  from: Key,
  to: Key,
  kind?: LinkKind,
];

export interface Architecture<Key extends string = string> extends Described {
  kind: "architecture";
  nodes: Record<Key, DiagramNode>;
  groups?: Record<string, Text>;
  links: readonly DiagramLink<Key>[];
}

export interface Bar {
  label: Text;
  /** From the bottom up. `unknown` is an amount nobody can explain. */
  parts: readonly { value: number; label?: Text; unknown?: boolean }[];
}

/** Amounts in dollars, drawn to scale. */
export interface Bars extends Described {
  kind: "bars";
  bars: readonly Bar[];
}

export const architecture = <Key extends string>(
  diagram: Omit<Architecture<Key>, "kind">,
): Architecture<Key> => ({ kind: "architecture", ...diagram });

export const bars = (diagram: Omit<Bars, "kind">): Bars => ({
  kind: "bars",
  ...diagram,
});

// ---------------------------------------------------------------------------
// Sizes, in SVG units. A drawing is about as wide as a phone (three columns), so
// its text stays readable there.

export const WIDTH = 342;
export const TILE = 44;
const COLUMN = 114;
export const LABEL_LINE = 15;
const NOTE_LINE = 14;
const LABEL_CHARS = 15;
const NOTE_CHARS = 17;
/** A drawing with more columns than this is turned on its side on a phone. */
const PHONE_COLUMNS = 3;
const MAX_COLUMNS = 5;

export type Direction = "across" | "down";

interface Point {
  x: number;
  y: number;
}

export interface PlacedNode extends Point {
  key: string;
  icon: DiagramNode["icon"];
  main: boolean;
  down: boolean;
  label: { text: string; y: number }[];
  note: { text: string; y: number }[];
}

export interface PlacedLink {
  kind: LinkKind;
  /** The path moved by (dx, dy), to draw two lines side by side. */
  path: (offset?: number) => string;
  middle: Point;
  /** The two strokes of the arrow at the end. */
  arrow: string;
}

export interface Layout {
  width: number;
  height: number;
  nodes: PlacedNode[];
  groups: { label: string; x: number; y: number; width: number; height: number }[];
  links: PlacedLink[];
}

/** Breaks a text into lines at the spaces. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    if (word.length > max) throw new Error(`"${word}" is too long for one line`);
    const last = lines.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= max)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

/** Whether the drawing needs a second, vertical version for phones. */
export const turnsOnPhone = ({ nodes }: Architecture) =>
  Math.max(...Object.values<DiagramNode>(nodes).map(({ at }) => at[0])) >
  PHONE_COLUMNS;

export function layout(
  diagram: Architecture,
  lang: ValidLanguage,
  direction: Direction = "across",
): Layout {
  const items = Object.entries(diagram.nodes).map(([key, node]) => {
    const [column, row] =
      direction === "across" ? node.at : [node.at[1], node.at[0]];
    const notes =
      node.note === undefined
        ? isAwsService(node.icon)
          ? [awsServices[node.icon]]
          : []
        : [node.note].flat().map((note) => (note as Text)[lang]);
    const label = wrap(node.label[lang], LABEL_CHARS);
    const note = notes.flatMap((line) => wrap(line, NOTE_CHARS));
    const height =
      TILE + 4 + label.length * LABEL_LINE + note.length * NOTE_LINE;
    return { key, node, column, row, label, note, height };
  });
  const find = (key: string) => items.find((item) => item.key === key)!;

  // The distance between two rows: the smallest one where nothing touches.
  const linked = (a: string, b: string) =>
    diagram.links.some(
      ([from, to]) => (from === a && to === b) || (from === b && to === a),
    );
  let pitch = 40;
  for (const a of items)
    for (const b of items) {
      const rows = b.row - a.row;
      if (rows <= 0) continue;
      const sameColumn = Math.abs(a.column - b.column) < 1;
      const line = linked(a.key, b.key) && (sameColumn || direction === "down");
      if (!sameColumn && !line) continue;
      const gap = Math.max(18, line ? 36 : 0, a.node.in !== b.node.in ? 46 : 0);
      pitch = Math.max(pitch, (a.height + gap) / rows);
    }

  const drawn = Math.max(...items.map(({ column }) => column)) * COLUMN;
  const width = Math.max(WIDTH, drawn);
  const left = (width - drawn) / 2;

  // Top of the box, and centre of the column.
  const place = ({ column, row }: (typeof items)[number]) => ({
    x: left + (column - 0.5) * COLUMN,
    y: (row - 1) * pitch,
  });

  const groups = Object.entries(diagram.groups ?? {}).map(([key, label]) => {
    const inside = items.filter(({ node }) => node.in === key);
    const columns = inside.map(({ column }) => column);
    const x = left + (Math.min(...columns) - 1) * COLUMN + 2;
    const y = Math.min(...inside.map((item) => place(item).y)) - 30;
    return {
      key,
      label: label[lang],
      x,
      y,
      width: left + Math.max(...columns) * COLUMN - 2 - x,
      height:
        Math.max(...inside.map((item) => place(item).y + item.height)) + 12 - y,
    };
  });

  // Move everything down so the highest piece starts at the top.
  const top =
    1 - Math.min(...items.map((item) => place(item).y), ...groups.map(({ y }) => y));
  const nodes = items.map((item) => {
    const { x, y } = place(item);
    const text = y + top + TILE + LABEL_LINE + 1;
    return {
      key: item.key,
      icon: item.node.icon,
      main: item.node.main ?? false,
      down: item.node.down ?? false,
      x,
      y: y + top,
      height: item.height,
      label: item.label.map((line, i) => ({ text: line, y: text + i * LABEL_LINE })),
      note: item.note.map((line, i) => ({
        text: line,
        y: text + (item.label.length - 1) * LABEL_LINE + (i + 1) * NOTE_LINE + 1,
      })),
    };
  });
  const at = (key: string) => nodes.find((node) => node.key === key)!;

  const links = diagram.links.map(([from, to, kind = "use"]): PlacedLink => {
    const a = at(from);
    const b = at(to);
    const columns = find(to).column - find(from).column;
    const rows = find(to).row - find(from).row;
    // Lines leave from the side, or from the top and bottom when the boxes are
    // in the same column or the drawing goes down.
    const vertical =
      direction === "down" ? Math.abs(rows) >= 0.5 : Math.abs(columns) < 0.5;
    const sign = Math.sign(vertical ? rows : columns);
    const edge = TILE / 2 + 5;
    const start = vertical
      ? { x: a.x, y: sign > 0 ? a.y + a.height + 6 : a.y - 5 }
      : { x: a.x + sign * edge, y: a.y + TILE / 2 };
    const end = vertical
      ? { x: b.x, y: sign > 0 ? b.y - 5 : b.y + b.height + 6 }
      : { x: b.x - sign * edge, y: b.y + TILE / 2 };
    const middle = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
    const [c1, c2] = vertical
      ? [{ x: start.x, y: middle.y }, { x: end.x, y: middle.y }]
      : [{ x: middle.x, y: start.y }, { x: middle.x, y: end.y }];

    for (const node of nodes) {
      if (node.key === from || node.key === to) continue;
      for (let i = 1; i < 20; i++) {
        const t = i / 20;
        const on = (k: "x" | "y") =>
          (1 - t) ** 3 * start[k] +
          3 * (1 - t) ** 2 * t * c1[k] +
          3 * (1 - t) * t ** 2 * c2[k] +
          t ** 3 * end[k];
        if (
          Math.abs(on("x") - node.x) < TILE / 2 + 6 &&
          on("y") > node.y - 4 &&
          on("y") < node.y + node.height
        )
          throw new Error(`the line from "${from}" to "${to}" crosses "${node.key}"`);
      }
    }

    const n = (value: number) => Math.round(value * 10) / 10;
    return {
      kind,
      middle,
      path: (offset = 0) => {
        const p = ({ x, y }: Point) =>
          vertical ? `${n(x + offset)} ${n(y)}` : `${n(x)} ${n(y + offset)}`;
        return `M${p(start)} C${p(c1)} ${p(c2)} ${p(end)}`;
      },
      arrow: vertical
        ? `M${n(end.x - 5)} ${n(end.y - sign * 6)} L${n(end.x)} ${n(end.y)} L${n(end.x + 5)} ${n(end.y - sign * 6)}`
        : `M${n(end.x - sign * 6)} ${n(end.y - 5)} L${n(end.x)} ${n(end.y)} L${n(end.x - sign * 6)} ${n(end.y + 5)}`,
    };
  });

  const bottom = Math.max(
    ...nodes.map(({ y, height }) => y + height),
    ...groups.map(({ y, height }) => y + top + height),
  );
  return {
    width,
    height: Math.ceil(bottom + 1),
    nodes,
    groups: groups.map((group) => ({ ...group, y: group.y + top })),
    links,
  };
}

// ---------------------------------------------------------------------------

const TALLEST_BAR = 175;
/** Where the bars stand. Their labels go below. */
export const BARS_BASE = 208;

/** The label of a bar, in lines. */
export const barLabel = ({ label }: Bar, lang: ValidLanguage) =>
  wrap(label[lang], LABEL_CHARS);
export const barsHeight = (bars: readonly Bar[], lang: ValidLanguage) =>
  BARS_BASE +
  17 +
  LABEL_LINE * Math.max(...bars.map((bar) => barLabel(bar, lang).length));

export const total = ({ parts }: Bar) =>
  parts.reduce((sum, { value }) => sum + value, 0);
/** How high one dollar is. */
export const barScale = (bars: readonly Bar[]) =>
  TALLEST_BAR / Math.max(...bars.map(total));

/** Checks what TypeScript can't, because `pnpm build` doesn't check types. */
export function validate(name: string, diagram: Architecture | Bars) {
  const fail = (problem: string): never => {
    throw new Error(`Diagram "${name}": ${problem}.`);
  };
  const text = (value: Text | undefined, what: string) => {
    for (const lang of ["es", "en"] as const)
      if (!value?.[lang]?.trim()) fail(`${what} has no text in "${lang}"`);
  };

  text(diagram.alt, "alt");
  if (diagram.caption) {
    text(diagram.caption.text, "the caption");
    if (diagram.caption.lead) text(diagram.caption.lead, "the caption lead");
  }

  if (diagram.kind === "bars") {
    if (diagram.bars.length < 1 || diagram.bars.length > 3)
      fail("it needs one to three bars");
    diagram.bars.forEach(({ label, parts }, i) => {
      text(label, `bar ${i + 1}`);
      if (!parts.length) fail(`bar ${i + 1} has no parts`);
      for (const part of parts) {
        if (!(part.value > 0)) fail(`bar ${i + 1} has a part that is not above zero`);
        if (!part.label) continue;
        text(part.label, `a part of bar ${i + 1}`);
        if (part.value * barScale(diagram.bars) < 23)
          fail(`"${part.label.es}" is too small for its text, join it with another part`);
      }
    });
    try {
      for (const lang of ["es", "en"] as const) barsHeight(diagram.bars, lang);
    } catch (error) {
      fail((error as Error).message);
    }
    return;
  }

  const nodes = Object.entries<DiagramNode>(diagram.nodes);
  if (!nodes.length) fail("it has no nodes");
  for (const [key, node] of nodes) {
    text(node.label, `"${key}"`);
    for (const note of [node.note ?? []].flat()) text(note, `the note of "${key}"`);
    if (!isAwsService(node.icon) && !Object.hasOwn(icons, node.icon))
      fail(`"${key}" uses an icon that does not exist, "${node.icon}"`);
    if (isAwsService(node.icon) && node.main)
      fail(`"${key}" can't be \`main\`: the AWS icons keep their own colours`);
    if (node.in !== undefined && !diagram.groups?.[node.in])
      fail(`"${key}" is in a group that does not exist, "${node.in}"`);
    if (!(node.at[0] >= 1 && node.at[1] >= 1))
      fail(`"${key}" needs a column and a row from 1`);
    for (const [other, { at }] of nodes)
      if (
        other !== key &&
        Math.abs(at[0] - node.at[0]) < 1 &&
        Math.abs(at[1] - node.at[1]) < 1
      )
        fail(`"${key}" and "${other}" are in the same place`);
  }
  for (const [key, label] of Object.entries(diagram.groups ?? {})) {
    text(label, `the group "${key}"`);
    const inside = nodes.filter(([, node]) => node.in === key);
    if (!inside.length) fail(`the group "${key}" is empty`);
    const between = (axis: 0 | 1, value: number) => {
      const all = inside.map(([, node]) => node.at[axis]);
      return value > Math.min(...all) - 1 && value < Math.max(...all) + 1;
    };
    for (const [other, node] of nodes)
      if (node.in !== key && between(0, node.at[0]) && between(1, node.at[1]))
        fail(`"${other}" would be drawn inside the group "${key}"`);
  }
  for (const [from, to] of diagram.links)
    for (const end of [from, to])
      if (!Object.hasOwn(diagram.nodes, end))
        fail(`a link points to "${end}", which does not exist`);

  const last = (axis: 0 | 1) => Math.max(...nodes.map(([, node]) => node.at[axis]));
  if (last(0) > MAX_COLUMNS) fail(`it has more than ${MAX_COLUMNS} columns`);
  if (last(0) > PHONE_COLUMNS && last(1) > PHONE_COLUMNS)
    fail(`with more than ${PHONE_COLUMNS} columns it can have ${PHONE_COLUMNS} rows at most, or it won't fit on a phone`);

  try {
    for (const lang of ["es", "en"] as const) {
      layout(diagram, lang);
      if (turnsOnPhone(diagram)) layout(diagram, lang, "down");
    }
  } catch (error) {
    fail((error as Error).message);
  }
}
