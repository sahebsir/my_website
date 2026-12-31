# Saheb Sir JEE maths

The website for sahebsir.in. It is a plain static site hosted on GitHub Pages, with no build step.

- `content.js`: contact details, notices, lecture and assignment links, questions, test and formulas. Most edits happen here.
- `index.html`: page layout, styling and behaviour.
- `test.html`: the timed mock test screen. To add a paper, add its questions with a `src` label and one line to `MOCKS` in `content.js`. JEE Advanced papers also list their `sections` with marks.

Sections with no content yet stay hidden while `draft` is `false` in `content.js`.
