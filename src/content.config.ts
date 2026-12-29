import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Entry ids are locale-prefixed by the directory layout: "es/sap-freezes",
// "en/sap-freezes". Both languages share a slug, so the id is `${lang}/${slug}`.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    /** Mostly case studies ("cloud" is for the cloud ones). A "guide" answers a
        question a client would search for; the rest are the occasional aside. */
    category: z
      .enum(["case-study", "cloud", "guide", "project", "research", "personal"])
      .default("case-study"),
    /** Slug of the job this post came out of, e.g. "mikmak". Links the post
        and the job to each other. */
    experience: z.string().optional(),
    /** For an anonymous case study that came out of a job: what to call the
        employer, e.g. "Empresa de logística". Don't set it with `experience`. */
    company: z.string().optional(),
    /** A made-up scenario, not work I did. It's labelled as an example wherever
        it shows up, and kept out of search engines and the sitemap. */
    example: z.boolean().default(false),
    /** The home page card. A case study without one is only in the blog. */
    card: z
      .object({
        problem: z.string(),
        action: z.string(),
        result: z.string(),
        /** Two diagrams that go under the card, before and after. */
        diagrams: z.array(z.string()).length(2).optional(),
      })
      .optional(),
    /** Puts the case before the others on the home page. */
    featured: z.boolean().default(false),
  }),
});

// One file per job and language, same id scheme as the blog. Only the latest
// position is kept; the markdown body is the longer story for /experience.
const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    /** One line on what the business does, for the home page. */
    summary: z.string(),
    location: z.string(),
    /** "2019-09"; the day is ignored. */
    start: z.coerce.date(),
    /** Leave out for the current job. */
    end: z.coerce.date().optional(),
    stack: z.array(z.string()),
  }),
});

export const collections = { blog, experience };
