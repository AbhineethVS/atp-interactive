# What is playable now

[Back to the plan](../README.md)

## What it contains

Someone opens the link, sees the four modules, the lab, and the revision section, and can begin immediately. Everything is open; nothing is locked.

| Lessons | What the student does |
| --- | --- |
| 1 to 8. Ways to solve a problem | Sorts problems, tries keys on a door, plans a trip, counts hens and goats, works back from 9:00, solves the Tower of Hanoi, escapes a maze |
| 9 and 10. From problem to program | Watches a CPU run a tiny program, then puts the six steps in order |
| 11 to 21. Python basics | Writes seven short programs, sorts values by type, works out expressions, and fills in bits |
| 22 to 35. Pseudocode | Runs nine small programs by hand, picks the right loop, and writes four programs from pieces |
| 36 to 41. Flowcharts | Learns the shapes, follows two flowcharts, and draws three |
| 42 to 70. Loops, functions and recursion | Steps through Python line by line, watches lists and dictionaries change, and follows the pile of calls |
| 71 to 92. Smart ways to solve problems | Opens a padlock, merges and sorts lists, fills tables, tries greedy choices, and runs random experiments |
| 93 to 110. Lab | Writes the 18 programs from the syllabus |
| 111 to 120. Revision | Goes through flashcards, mixed questions, and two practice papers |

Every lesson in the modules and the lab ends with what they learned, a quick check, and an exam-style question with a model answer. Drafts and completed lessons are kept in the same browser.

## How it works

- React and TypeScript with Vite. The lesson text, tasks, and questions are in `src/lessons`, one file per module. Each kind of activity is in `src/activities`.
- Python runs in the browser with Pyodide, inside a Web Worker, so an endless loop can be stopped. The editor and Python load only for lessons that use them.
- `src/explain.ts` turns Python errors and wrong answers into two plain sentences: what happened, and what to try.
- Lessons without code share one step player. It can be stepped, played, or replayed, and it stops when the student has to work something out.
- `src/pseudocode.ts` runs the pseudocode and flowcharts and writes the explanation for each step, so a new one only needs its lines or shapes and some inputs.
- No accounts, database, or server. Nothing has been deployed yet.

## Before showing it to anyone

- Finish every lesson from a clean browser using only what is on the screen.
- Make common mistakes on purpose: missing quotes, `Print` with a capital P, no `int()`, an empty input, an endless loop. Each message should be clear to someone who has never coded.
- Try it with the keyboard only, on a small laptop, and on a phone.

## What to ask

1. Was there any point where you did not know what to do?
2. Did the messages help you fix a mistake?
3. Could you explain the idea to a friend after the lesson?
4. For mentors: is the balance of theory, tracing, and code right for the exam and the lab?

**Decision after review:** Fix whatever confused people before sharing it more widely.
