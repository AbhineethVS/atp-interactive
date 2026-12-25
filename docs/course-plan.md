# Course plan

[Back to the plan](../README.md)

The KTU B.Tech 2024 syllabus for **UCEST105: Algorithmic Thinking with Python** is the source for coverage. Chapter names can be playful, but the map and practice filters will keep the real module numbers and topic names visible. The opening three Python lessons are in the mentor preview; the rest of the coverage below is planned.

## Chapter 1 · The Campus Workshop

**Module 1: Problem solving and Python essentials**

- **First programs:** Output, variables, numbers and strings, input and conversion, arithmetic and precedence, and a first use of `math`. The preview starts here so a beginner gets to run code quickly.
- **How to tackle a problem:** Pick among trial and error, heuristics, means–ends analysis, and working backward/backtracking in short scenarios. Use a small puzzle to explain how a strategy changes the next decision.
- **From problem to program:** Work through the computer as a model of computation, then understanding the problem, modelling it, designing an algorithm, coding, testing, and evaluating it. Give the student a short flawed brief and ask what to clarify before coding.

**Checkpoint:** Use inputs to make a small calculator, then explain one assumption and one test case.

## Chapter 2 · The Route Room

**Module 2: Pseudocode and flowcharts**

- Introduce what pseudocode is for. Move through sequence, selection (`if`/`else` and case), and repetition (`for`, `while`, and repeat-until).
- Teach flowchart symbols in context: start/end, process, input/output, decision, module call, loop, arrows, and on/off-page connectors. Ask students to choose the next branch, step forward, and see variable values change. Use small pre-authored diagrams; a freeform flowchart editor isn't needed to learn tracing.
- Reuse syllabus examples: expression evaluation, simple interest, comparisons, grade bands, counting down, summing inputs, factorial, and finding the largest of a set of inputs. Use a new input for a second run so the student tests more than one path.

**Checkpoint:** Trace and repair a small flowchart, then write pseudocode for a similar problem. Keep the written version useful even when there is no editor open.

## Chapter 3 · The Control Room

**Module 3: Python control flow, collections, functions, and recursion**

- Move from paper algorithms to `if`/`elif`/`else`, `for` with `range`, and `while`. Practice conditions, accumulation, and spotting an off-by-one error.
- Choose Python data structures by what they do: strings, lists, tuples, sets, and dictionaries; include NumPy arrays as their own lesson. Make the differences visible with a short input/output example.
- Decompose a problem into functions, test each part, and cover more than one return value. Use the top three values in a list and merge sort to show which work belongs in each part.
- Trace base cases, progress toward them, and call-stack unwinding. Use the syllabus examples of factorial, Fibonacci, GCD, addition, and digit sum. Include a broken stopping condition the student can fix.

**Checkpoint:** Use functions to build part of the Club Registration Desk, and explain one recursive trace separately. The project doesn't need recursion just to tick a box.

## Chapter 4 · The Strategy Lab

**Module 4: Computational approaches**

- **Brute force:** Enumerate possible combinations in a small fictional color puzzle.
- **Divide and conquer:** Split and merge small lists; discuss when splitting works well and when it adds overhead.
- **Dynamic programming:** Compare a Fibonacci call tree with a table that reuses answers.
- **Greedy:** Pick the shortest tasks to fit as many as possible under a time limit. Compare a local choice with looking at combinations, and show that a greedy rule doesn't solve every problem.
- **Randomized approaches:** Repeat a small coupon-collector or hat-check simulation, compare trials, and explain why outcomes vary while the average can settle.

**Checkpoint:** Match a method to a scenario and explain the choice. This module is introductory and diagrammatic/algorithmic in the syllabus. Keep formal analysis and long implementations out of the required path.

## Labs, theory, and revision

- **Lab practice:** Plan tasks for the syllabus's lab list: basics/types/arithmetic/strings, date formatting, NumPy array operations, comparisons and temperature conversion, nested patterns and primes, recursive factorial/addition/multiplication/GCD, triangle checks, Python modules/imports, and mobile-number validation. Date formatting and imports can fit into later practice; NumPy and multi-file imports need their own runtime checks before release.
- **Theory and viva:** Put one focused prompt after a relevant activity. Ask for the idea in the student's own words, then show what a good answer should cover. Examples: why a loop terminates, why a flowchart branch is taken, or how a function is decomposed. Written work is self-checked, not graded by the app.
- **Written exam practice:** Add original KTU-style 3-mark prompts and longer 9-mark questions by module, with a marking outline. Clearly label them as practice material, not official past papers.

## How to write a lesson

Give each lesson one objective and a small task. Start with a concrete example; make the student do something with it; give a hint or explanation at the point they get stuck. Think in short blocks that fit a few minutes, without timing the student.

For code tasks, keep the starter program, sample input/output, checks, and reference solution together under one lesson ID. Try the suggested solution, a valid alternative, and one likely mistake. For trace and written tasks, prepare a worked explanation. Use the story for context, not as a prerequisite to understanding the exercise.
