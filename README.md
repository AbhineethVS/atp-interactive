# ATP Adventure

*Working title. Modules 1 and 2 are complete. Module 4 has one trial lesson, and the rest is planned.*

ATP Adventure is a pixel-art website for KTU's **Algorithmic Thinking with Python (UCEST105)**. A first-year student opens the course map, picks a short lesson, learns one idea by doing something with it, and gets feedback in plain words. Some lessons use real Python; many do not need code at all. Practice challenges, a playground, and guided projects are planned additions.

The site takes its learning rhythm from Codédex: short explanations, an editor beside the exercise, and a clear next step. The lesson screen follows its full-window layout and pressure-plate buttons; the writing, name, and logo are our own. The main goal is to make each idea simple to understand.

## The plan

- [Product and page plan](docs/product-plan.md) — what each screen contains, how students move through it, and how the pixel UI should feel.
- [Course plan](docs/course-plan.md) — what we'll teach across the four modules, including theory, lab work, and revision.
- [Mentor preview](docs/mentor-preview.md) — what is playable now, how it works, and what to ask mentors and students.

## Run the preview

Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+:

```sh
npm ci
npm run dev
```

Open the address Vite prints. There are 42 lessons: 21 in Module 1, 20 in Module 2, and one in Module 4. Seven use Python and the rest are puzzles and step-by-step animations. Python runs inside the browser, with no account or server-side code runner. Drafts and progress stay in the current browser.

For a static build, run `npm run build`; the deployable files are in `dist`. To run the browser checks, install the Playwright browser with `npx playwright install chromium --only-shell`, then run `npm test`.

The course is built one module at a time, with a review after each. Module 3 is next.
