# Portfolio

> AWS reviews, migrations and monthly support for companies that run their own
> software.

The site for my work as an independent cloud architect on AWS. It should get
conversations with possible clients started: someone non-technical, on a phone,
should see in about ten seconds what I do, who it's for and how to reach me.
The main action is a WhatsApp message, email is the alternative, and the CV and
the full experience are still there but secondary.

"Cloud Architect" is the service on offer, not a position I've held. The jobs
keep their real titles, and nothing on the site may promise 24/7 support,
guaranteed savings or legal compliance.

> **Status:** the contact details, portrait, CV, the three jobs and the two case
> studies (`sap-freezes`, `invoice-queue`) are real. The two `cloud` cases
> (`office-server-to-aws`, `aws-bill-review`) are temporary example scenarios
> with made-up companies, labelled as such. Delete them, in both languages, when
> there is a real cloud case.

## How it's organised

| Page          | What it's for                                                                 |
| :------------ | :---------------------------------------------------------------------------- |
| `/`           | The services page: hero, two lists of problems (a server in the office, or AWS already) that each lead to their service, the services with a sample of what the client gets, how I work, case studies, about me and a contact call to action. |
| `/nube`       | For companies with a server in the office that do not use the cloud yet: what changes in a power cut, what I would do with each problem, a sample plan and the questions to ask first. It has its own WhatsApp message and no AWS service names. |
| `/experience` | The longer story: a timeline that links to each job, then one entry per job with the problems solved there, the stack and related posts. Linked from the nav, "About me" and the footer. |
| `/blog`       | Case studies and writing, filterable by category.                             |

Every page except the 404 ends with the same contact call to action as the home
page (`Cta.astro`, which a page can give its own title, text and WhatsApp message).

**Navigation.** Every word in the nav opens a page: Services is the home page, then
Experience and Blog. The Contact button goes to the contact box of the page you
are on. Posts mark Blog as the current entry and `/nube` marks Services. Only the
other language is shown.

Also generated: `/sitemap.xml`, `/robots.txt` and a `404` page (set to `noindex`).

Case studies and jobs link to each other. A post names its job in the
`experience` frontmatter field; leave it out for an anonymous case study and set
`company` instead (e.g. "Empresa de logística"). Both current ones are anonymous.

## Stack

- [Astro](https://astro.build) with the `ClientRouter` for page transitions
- [Tailwind CSS v4](https://tailwindcss.com), with the colour tokens in
  `src/styles/global.css`, next to `.prose`, the style of all Markdown text
- Outfit and JetBrains Mono through Astro's font API
- Content collections for the blog and the experience entries
- [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/) for the articles with diagrams
- No UI framework: icons are inline SVGs in `src/lib/icons.ts`, and diagrams are
  SVGs drawn at build time

**Layout.** Everything lines up on one 56rem column (`max-w-4xl` inside `px-6`),
header and footer included. Blog, posts and experience put dates on the left
(11rem) and text on the right from `lg` up.

## Project structure

```text
/
├── PRODUCT.md               Who the site is for, positioning, brand limits and what must not be claimed
├── deploy/                  Dockerfile and nginx.conf for production (see Deployment)
├── public/                  Logo, background, CV, favicons and og-{es,en}.png (files that need a fixed URL)
├── src/
│   ├── components/          Hero, Problems, Services, Process, Cases, About, Cta, PageHeader, Nav, Footer…
│   ├── content/
│   │   ├── blog/{es,en}/    One file per post and language, `.md` or `.mdx`
│   │   └── experience/{es,en}/  One markdown file per job and language
│   ├── data/profile.ts      Contact details, asset paths and the technologies list
│   ├── diagrams/            One file per diagram, with its texts
│   ├── i18n/                UI strings (ui.ts) and language helpers
│   ├── layouts/Layout.astro
│   ├── lib/                 Helpers: experience.ts, seo.ts (URLs and schema.org data), whatsapp.ts, diagram.ts (types, layout and checks of the diagrams), icons.ts, aws.ts
│   ├── pages/               index, nube, experience, blog, 404, sitemap.xml, robots.txt
│   │                        (English is generated under /en/)
│   └── styles/global.css
└── astro.config.mjs
```

`Skills`, `Experience` and `BlogTeaser` are sections of the earlier home page. No
page uses them now.

## Content

**Languages.** Spanish is the default and has no URL prefix; English lives under
`/en/`. Both languages of a post or job share a slug, and the entry id is
`${lang}/${slug}`. UI text lives in `src/i18n/ui.ts`, so every new string needs
both languages.

**Blog post.** Add `src/content/blog/{es,en}/<slug>.md`, or `.mdx` if it has diagrams:

```md
---
title: ...
description: ...
pubDate: 2026-01-15
category: case-study # case-study | cloud | guide | project | research | personal
experience: mikmak # optional: slug of a job
company: Empresa de logística # optional, instead of `experience`: anonymous employer
featured: true # optional: first on the home page
example: true # optional: a made-up scenario (labelled, noindex, not in the sitemap)
card: # optional: shows a case study on the home page
  problem: ...
  action: ...
  result: ...
  diagrams: [office-server-before, office-server-after] # optional: under the card
---
```

**Diagrams.** Each one is a file in `src/diagrams/` that says what is in it and what
connects to what; the site draws it, with the official AWS icons
(`src/assets/aws/`). In an article, write `<Diagram name="..." />`. How to make one
is in [`.claude/rules/diagrams.md`](.claude/rules/diagrams.md).

**Home page cases.** Every `case-study` or `cloud` post with a `card` is on the
home page, the `featured` ones first and then the newest. The `example` ones get
their own block, apart from the real cases. For a future cloud case, set
`category: cloud` and `featured: true` in both languages.

**Guide.** `category: guide` is for an article that answers a question a client
would type into Google. Every price and fact links to its source and says its date.

**Case study.** The required and optional sections, and the frontmatter rules,
are in [`.claude/rules/case-studies.md`](.claude/rules/case-studies.md).

**Job.** Add `src/content/experience/{es,en}/<slug>.md`. Keep only the latest
position and leave `end` out for the current job. The body is shown in full, so
keep it short: tell the problems that were solved, with `###` headings when there
are several, and put figures in the sentences. The schemas are in `src/content.config.ts`.

**Profile.** Contact details (email, phone, LinkedIn, GitHub), the portrait
(`src/assets/personal.jpg`, resized by Astro) and the CV
(`public/cv.pdf` in English, `public/cv-es.pdf` in Spanish) are set in
`src/data/profile.ts`. The WhatsApp links open with a message from `whatsapp` in
`ui.ts` (`message`, or `cloud` on `/nube`); build them with `whatsappUrl()`.

## SEO

`src/components/Seo.astro`, rendered by `Layout.astro`, writes the head tags for
every page: description, canonical URL, `hreflang` links to the other language,
Open Graph and Twitter cards, and JSON-LD from `src/lib/seo.ts` (a `Person`,
a `WebSite` and one `Service` per service on the home page, a `Service` on `/nube`, `BlogPosting` on
posts, breadcrumbs on the rest).

- Each page passes `title` and `description` to `<Layout>`. The home page
  leaves both out and gets `meta.homeTitle` and `meta.description` from
  `ui.ts`. Posts use their frontmatter
  `title` and `description`, so write both for search results: a title under
  about 60 characters and a description of 120 to 160.
- `public/og-es.png` and `og-en.png` are the 1200×630 social preview images.
  They are static, so redo them if the headline, the tag or the name changes.
- Canonical URLs end in a slash, to match the sitemap. The host should redirect
  the version without one.
- `sitemap.xml` is written by hand (`src/pages/sitemap.xml.ts`) because
  `@astrojs/sitemap` leaves out the English copies of the blog posts.

## Accessibility

Keyboard use has to be as clear as mouse use. The rules, such as mirroring every
hover cue on focus and the minimum text contrast, are in
[`.claude/rules/accessibility.md`](.claude/rules/accessibility.md). Follow them
when adding components.

## Commands

Run everything from the project root. Node 22.12 or newer is required.

| Command          | Action                                      |
| :--------------- | :------------------------------------------ |
| `pnpm install`   | Install dependencies                        |
| `pnpm dev`       | Start the dev server at `localhost:4321`    |
| `pnpm build`     | Build the production site to `./dist/`      |
| `pnpm preview`   | Preview the build locally before deploying  |

## Deployment

The site is fully static. `deploy/Dockerfile` builds it and serves `dist/` with
nginx (`deploy/nginx.conf`: relative redirects, so `/experience` goes to
`/experience/`, the 404 page, and long cache headers for `/_astro/`). It runs on
a DigitalOcean droplet through Dokploy, which builds the image on every push to
the deployed branch. TLS is handled by Dokploy's proxy, so nginx only listens on
port 80. DNS is on Cloudflare.

In Dokploy, choose the **Dockerfile** build type and set the Dockerfile path to
`deploy/Dockerfile`, with the Docker context path left as `.`.
