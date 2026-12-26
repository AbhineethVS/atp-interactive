# What is playable now

[Back to the plan](../README.md)

## What it contains

Three previous papers with answers, 24 topic pages, 92 lessons, 18 lab experiments, 4 flashcard decks, and 2 mock exams. Everything is open; nothing is locked. See the [course plan](course-plan.md) for the full list.

Drafts, finished lessons, and answered questions are kept in the same browser.

## How it works

- React and TypeScript with Vite. The lesson text, tasks, and questions are in `src/lessons`, one file per module. Papers, answers, and topic notes are in `src/exam`. Each kind of activity is in `src/activities`.
- Python runs in the browser with Pyodide, inside a Web Worker, so an endless loop can be stopped. The editor and Python load only for lessons that use them.
- `src/explain.ts` turns Python errors and wrong answers into two plain sentences: what happened, and what to try.
- Lessons without code share one step player. It can be stepped, played, or replayed, and it stops when the student has to work something out.
- `src/pseudocode.ts` runs the pseudocode and flowcharts and writes the explanation for each step, so a new one only needs its lines or shapes and some inputs.
- No accounts, database, or server.

## Before showing it to anyone

- Finish every lesson from a clean browser using only what is on the screen.
- Make common mistakes on purpose: missing quotes, `Print` with a capital P, no `int()`, an empty input, an endless loop. Each message should be clear to someone who has never coded.
- Try it with the keyboard only, on a small laptop, and on a phone.

## What to ask

1. Was there any point where you did not know what to do?
2. Did the messages help you fix a mistake?
3. Could you explain the idea to a friend after the lesson?
4. For teachers and seniors: are the model answers correct, and would they get full marks?

**Decision after review:** Fix whatever confused people before sharing it more widely.
