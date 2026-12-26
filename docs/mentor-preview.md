# The trial

[Back to the plan](../README.md)

## What it contains

Someone opens the link, sees the four modules, and can begin immediately. Six lessons are playable, enough to try each kind of activity before the full course is built.

| Lesson | Kind | What the student does |
| --- | --- | --- |
| 1. Print a message | Python | Shows the word `Hello` |
| 2. Use variables | Python | Multiplies `price` by `quantity` |
| 3. Ask for a number | Python | Reads a number and prints double; checked with 4 and 10 |
| 4. Follow the steps | Pseudocode trace | Runs a loop by hand and fills in each new total |
| 5. Read a flowchart | Flowchart | Follows a bus-ticket flowchart for ages 8 and 30 |
| 6. Pick the best one now | Greedy puzzle | Plans a day where greedy works, then finds coins where it does not |

Every lesson ends with what they learned and a quick check. Lessons 3 to 6 also have an exam-style question with a model answer. Drafts and completed lessons are kept in the same browser.

## How it works

- React and TypeScript with Vite. The lesson text, tasks, and questions are all in `src/lessons.ts`.
- Python runs in the browser with Pyodide, inside a Web Worker, so an endless loop can be stopped. The editor and Python load only for lessons that use them.
- `src/explain.ts` turns Python errors and wrong answers into two plain sentences: what happened, and what to try.
- Lessons without code share one step player. It can be stepped, played, or replayed, and it stops when the student has to work something out.
- No accounts, database, or server. Nothing has been deployed yet.

## Before showing it to anyone

- Finish all six lessons from a clean browser using only what is on the screen.
- Make common mistakes on purpose: missing quotes, `Print` with a capital P, no `int()`, an empty input, an endless loop. Each message should be clear to someone who has never coded.
- Try it with the keyboard only, on a small laptop, and on a phone.

## What to ask

1. Was there any point where you did not know what to do?
2. Did the messages help you fix a mistake?
3. Could you explain the idea to a friend after the lesson?
4. For mentors: is the balance of theory, tracing, and code right for the exam and the lab?

**Decision after review:** Fix whatever confused people, then build the rest of the course in syllabus order.
