# Ethos

Two ideas decide the look and the machinery of this site when there is a choice. When in doubt about a
direction, ask which answer they point to.

## Shibumi

Understated elegance: the beauty of what is left out. A page should read like a printed datasheet, not an
interface. Nothing is on it to impress; everything is on it to answer a question.

In practice:

- One accent colour, for rank and selection only. Never for emphasis or decoration.
- One boxed element per page, and only when something is wrong.
- A chip is an alarm. Taxonomy is a caption.
- Space is a material. Deleting an element is a design decision, not a loss.
- If two elements say the same thing, remove one of them.

## The AK-47 ethos

Rugged simplicity: few parts, works in mud, repairable by one person with basic tools, honest about wear.

In practice:

- No client-side JavaScript. Not a little — none. The page still reads with the stylesheet half-broken.
- System fonts, no images, no webfonts, no CDN. Two requests per page.
- One stylesheet, one build step, no services to keep alive.
- When the data is missing, the page says so. A gap is printed, never filled with a plausible guess.
- Nothing decays silently: a number carries the date it was checked, and the page carries the date it was
  built, so a reader can tell how stale the whole thing is without trusting a flag.
- The build refuses what the rules forbid: a score without a basis, an axis that separates nothing, a price
  that is ancient, a bare URL in prose, a link that is not in the link file.

## Content

The same two ideas apply to the prose.

- Every section answers a buying question. A section that explains the method belongs on the methodology page,
  not in the body of a niche.
- A change to a price, a score or a warranty fact belongs in the update log, not in the niche that was changed.
- No two sections may make the same point in different words. If two headings could be swapped without loss,
  one of them is spare.
- Short is not the goal. Nothing spare is. A 120-word page that answers the question is finished.

## Five tests before shipping a change

1. What does this add, and what does it replace?
2. With images blocked, CSS half-broken and JavaScript off, does the page still answer the question?
3. Is there a number on the page without the date that justifies it?
4. Is any colour, box or chip used beyond what the rules allow?
5. Could one person fix this in a text editor at 2am without a build tool?
