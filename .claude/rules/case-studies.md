# Case studies

A case study is a blog post with `category: case-study`, or `category: cloud` if
it is about cloud work. It shows a potential
client how I approach a real problem. Write it in my voice (the `my-voice`
skill, published register), in `es` and `en` with the same slug.

## Frontmatter

- **Required:** `title` (under about 60 characters), `description` (120 to 160
  characters, written for search results), `pubDate`, `category`.
- **Optional:** `experience`, the slug of the job it came from. Leave it out
  for an anonymous case study, and then don't name the company in the text
  either ("a logistics company in Ecuador").
- **Optional:** `company`, what to call the employer in an anonymous case study
  ("Empresa de logística"). It also labels the case as work done as an employee,
  so don't use it for an independent client.
- **Optional:** `card` (`problem`, `action`, `result`), one to three short
  sentences each, using only what the article says. It puts the case on the home
  page with no labels, so write full sentences. A real case opens with `result`
  in large text, so make it one or two short sentences that work on their own. An
  example reads in order and can have two diagrams under it, before and after:
  `diagrams: [name, name]`, showing only what the article says (see
  [`diagrams.md`](diagrams.md)).
  `featured: true` puts it first.

## Sections

Use `h2` for sections. The headings can be worded to fit the story, but these
four are required, in this order:

1. **Context.** The business, the system and who depended on it, in a few
   sentences. Include my role: what was mine and what wasn't.
2. **The problem.** What was breaking, who it hurt, how often and what it cost.
   Concrete ("IT reset it several times a day"), not abstract ("stability
   issues").
3. **What I did.** How I found the cause, what I decided and why. This is the
   part a client reads for, so it gets the most space.
4. **Result.** What changed, with real numbers if there are any. One or two
   short sentences.

Optional, when they add something:

- **Options ruled out.** Recommended: the trade-offs are what make it an
  architecture post. Can live inside "What I did".
- **Constraints.** Licences, on-premises only, no budget, no vendor support,
  decisions above me.
- **A diagram or short code snippet.** Only if it shows something the prose
  can't. How to make one is in [`diagrams.md`](diagrams.md).
- **What I'd tell a client.** One honest lesson or a thing I'd do differently.

## Rules

- Only real facts, except in example scenarios (below). Ask me when something is missing; never invent a number,
  date or result.
- About 600 to 1,200 words.
- Honest and modest: say what I didn't know or couldn't find out, and give
  credit or disagreement plainly.
- Don't make a person look bad. People are described by role ("my boss"), with
  they/them if a pronoun is needed.

## Example scenarios

A made-up case is allowed only as an example of how I would work, and it must
never pass for something I did:

- Set `example: true`. It adds the notice and the labels, keeps the post out of
  search engines and the sitemap, and separates it from the real cases on the
  home page.
- Write it in the conditional ("I would…"), start the `description` with
  "Example scenario:", and describe the company instead of giving it a name that
  could belong to a real one.
- No results, savings or testimonials. End with what the client should have, not
  with what happened.
