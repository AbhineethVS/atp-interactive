# ATP Adventure

*Working title. The first workshop is playable; the remaining chapters are planned.*

ATP Adventure is a pixel-art website for KTU's **Algorithmic Thinking with Python (UCEST105)**. A first-year student opens the course map, picks a short lesson, writes real Python in the browser, and gets feedback right there. Practice challenges, a playground, and guided projects are planned additions.

The site takes its learning rhythm from Codédex: short explanations, an editor beside the exercise, and a clear next step. The writing, sprites, and world are our own. The adventure gives the course personality; students spend most of their time reading, thinking, and writing Python.

## The plan

- [Product and page plan](docs/product-plan.md) — what each screen contains, how students move through it, and how the pixel UI should feel.
- [Course plan](docs/course-plan.md) — what we'll teach across the four modules, including theory, lab work, and revision.
- [Mentor preview](docs/mentor-preview.md) — the exact first build, how it will work, and what to ask mentors and students.

## Run the preview

Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+:

```sh
npm ci
npm run dev
```

Open the address Vite prints. The preview has a welcome screen, a course map, and three lessons: print a message, calculate with variables, then read an input and use it in a calculation. Python runs inside the browser, with no account or server-side code runner. Drafts and progress stay in the current browser.

For a static build, run `npm run build`; the deployable files are in `dist`. To run the browser checks, install the Playwright browser with `npx playwright install chromium --only-shell`, then run `npm test`.

The next step is to show this slice to mentors and a few first-years. Use their feedback before expanding the course.
