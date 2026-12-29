# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** the general manager, technology manager or owner of an Ecuadorian
company of 10 to 100 people that depends on its software, their own or bought.
There are two starting points. Some have a server in the office and know nothing
about the cloud: someone in IT says it can be done and they are not sure. Others
already use AWS without clear control of costs and security. Many are not technical and arrive from a phone. Their job is to find out
whether this person can help them, and to get in touch.

**Secondary:** software shops without a cloud specialist.

## Product Purpose

damianbriones.dev presents Damián Briones as an independent AWS cloud architect.
It exists to start conversations with possible clients.

Success is a WhatsApp message from the right kind of company. Email is the
alternative. Someone non-technical on a phone should understand in about ten
seconds what is offered, who it is for and how to get in touch. The CV and the
full experience stay available but secondary.

## Positioning

Understands the infrastructure and also the application. Damián comes from
building enterprise systems for banking, logistics and commerce, so the work
covers how the software behaves and not only the servers it runs on.

## Operating Context

- Services: two starting points, both with fixed scope and price agreed
  beforehand. "Should you move to the cloud?" (a conversation and a look at the
  server, then a two-page plan in plain words; the answer can be "not yet") and
  the AWS review (read-only access, then a report). After either one, migration
  to AWS in stages and monthly support.
- On `/nube` the client's IT team is an ally: I work with them and they stay in
  charge of the day to day.
- How an engagement goes: conversation, review, proposal with scope, timeline
  and price, then implementation in stages with documentation.
- WhatsApp links open with a prefilled message in the page's language.
- Based in Quito, Ecuador. Replies in Spanish or English.

## Capabilities and Constraints

- Static Astro site. Spanish is the default and English lives under `/en/`, with
  the same sections and content in both.
- Pages: home (services), `/nube` (companies not on the cloud yet), `/experience`, `/blog` with case studies.
- "Cloud Architect" is the service on offer, not a position held. The jobs keep
  their real titles.
- No promises of 24/7 support, guaranteed savings or legal compliance.
- No prices on the site yet.
- Say what the cloud does not fix: it does not bring the power back in the
  office, it does not speed up a slow program by itself and it is not always
  cheaper.
- Bought software depends on what the vendor allows. Scanning paper documents is
  not offered, only where to store them and who can see them.
- Visits in person are possible in Quito ("puedo ir"), not promised to every
  client. The rest of the work is remote.
- There is no real office-to-cloud migration to show, so never say or suggest
  that there is one.
- Case studies from past employers stay anonymous ("a logistics company") and
  are labelled as work done as an employee, not as cloud projects or independent
  clients.
- Example scenarios with made-up companies are allowed only when they are
  visibly labelled as examples. The current two are temporary.

**Undecided:**

- Whether the home page may mention production AWS experience. For now it does
  not, and the detail stays on `/experience`.
- When prices can be shown.

## Brand Commitments

- **Name:** Damián Briones. The accent drops in English (Damian Briones).
- **Fixed in any redesign:** the DB monogram, the current portrait, the colours
  and typefaces, and the background line drawing. Files and tokens are listed
  under Evidence on Hand.
- **Voice:** first person, direct, plain and honest, including about what
  is not known. No hype, no exclamation marks, no em dashes, no corporate filler.
  Spanish addresses the reader as "tú".

## Evidence on Hand

- **Real cases:** `invoice-queue` and `sap-freezes`, in
  `src/content/blog/{es,en}/`.
- **Example scenarios (made up):** `office-server-to-aws` and `aws-bill-review`,
  same folder. They are not evidence of past work.
- **Experience:** three jobs since August 2019, in `src/content/experience/`.
- **Technologies:** AWS, Docker, OpenTofu, Azure DevOps, PostgreSQL, Redis and
  .NET (`src/data/profile.ts`).
- **Brand assets:** monogram in `public/damian-*.svg`, portrait in
  `src/assets/personal.jpg`, line drawing in `public/lines-bg.svg`, colours in
  `src/styles/global.css`, Outfit and JetBrains Mono in `astro.config.mjs`.
- **CV:** `public/cv.pdf` (English) and `public/cv-es.pdf` (Spanish), the version
  of December 28, 2026. Its dates and titles match the experience page.

Not available, so never make them up: testimonials, independent clients, real
cloud case studies, an AWS certification (only once Damián confirms it), savings
figures, and before-and-after numbers for the two real cases beyond what the
articles say.

## Product Principles

1. **One next step.** Everything leads to a conversation on WhatsApp. Anything
   else is secondary.
2. **Written for the person who pays, not for engineers.** Name the problem in
   the client's words. The technical depth is in the case studies.
3. **Only what is true.** Leave a gap out before filling it with something
   invented, and label examples as examples.
4. **Say the limits.** Downtime, costs and trade-offs are stated up front.
5. **Both languages are the real site.** Nothing ships in only one of them.

## Accessibility & Inclusion

The rules are in `.claude/rules/accessibility.md`: full keyboard use with every
hover cue mirrored on focus, a visible focus ring, at least 4.5:1 contrast for
readable text, correct heading order, translated screen-reader text and reduced
motion support.
