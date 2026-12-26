# ATP Adventure

*Working title. All four modules, the lab experiments and the revision section are built and ready to be tested.*

ATP Adventure is a pixel-art website for KTU's **Algorithmic Thinking with Python (UCEST105)**. A first-year student opens the course map, picks a short lesson, learns one idea by doing something with it, and gets feedback in plain words. Some lessons use real Python; many do not need code at all. After the four modules come the 18 lab experiments, flashcards, mixed questions, and two practice papers.

The site takes its learning rhythm from Codédex: short explanations, an editor beside the exercise, and a clear next step. The lesson screen follows its full-window layout and pressure-plate buttons; the writing, name, and logo are our own. The main goal is to make each idea simple to understand.

## The plan

- [Product and page plan](docs/product-plan.md) — what each screen contains, how students move through it, and how the pixel UI should feel.
- [Course plan](docs/course-plan.md) — what the four modules, the lab, and the revision section teach.
- [Mentor preview](docs/mentor-preview.md) — what is playable now, how it works, and what to ask mentors and students.

## Run the preview

Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+:

```sh
npm ci
npm run dev
```

Open the address Vite prints. There are 120 exercises: 21 in Module 1, 20 in Module 2, 29 in Module 3, 22 in Module 4, 18 lab experiments, and 10 for revision. Most are puzzles and step-by-step animations; the lab and some lessons use Python. Python runs inside the browser, with no account or server-side code runner. Drafts and progress stay in the current browser.

For a static build, run `npm run build`; the deployable files are in `dist`. To run the browser checks, install the Playwright browser with `npx playwright install chromium --only-shell`, then run `npm test`.

Next: go through every exercise as a student and fix whatever is unclear.
