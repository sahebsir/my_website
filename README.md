# Saheb Sir JEE maths

The website for sahebsir.in. It is a plain static site hosted on GitHub Pages, with no build step.

- `content.js`: contact details, notices, lecture and assignment links, questions and mock tests. Most edits happen here.
- `formulas.js`: the chapter-wise formula sheets. The comment at the top explains how to add a formula or a chapter.
- `index.html`: page layout, styling and behaviour.
- `test.html`: the timed mock test screen. To add a paper, add its questions with a `src` label and one line to `MOCKS` in `content.js`. Write the label as `JEE Main 2026, 21 January, Shift 1` or `JEE Advanced 2026, Paper 1`: the exam, year, date and shift choices are read from it. JEE Advanced papers also list their `sections` with marks.

Sections with no content yet stay hidden while `draft` is `false` in `content.js`.
