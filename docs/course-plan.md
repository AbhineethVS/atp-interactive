# Course plan

[Back to the plan](../README.md)

The KTU B.Tech 2024 syllabus for **UCEST105: Algorithmic Thinking with Python** is the source for coverage. Lessons follow the syllabus order and use plain titles. Modules 1 and 2 are built. Module 4 has one trial lesson. The rest of the coverage below is planned.

## Module 1: Problem solving & Python basics

Built, 21 lessons.

- **Ways to solve a problem:** well-defined and ill-defined problems, trial and error, heuristics, guess and check, working backwards, means-ends analysis with the Tower of Hanoi, backtracking, and choosing a strategy.
- **From problem to program:** the computer as a model of computation and the instruction cycle, then the six steps from understanding a problem to evaluating the solution.
- **Python basics:** output, variables and naming, data types, input, `sep` and `end`, division and remainder, precedence, comparing and logical operators, the `math` module, bitwise operators, and testing and debugging.

## Module 2: Pseudocode & flowcharts

Built, 20 lessons.

- **Pseudocode:** what it is and why we use it, sequence, `IF` and `ELSE`, `ELSE IF`, `CASE`, `FOR`, `WHILE`, `REPEAT-UNTIL`, and choosing a loop. Students then write four programs from pieces: smallest of three, factorial, largest of many, and an average that stops at zero. The last lesson reverses a number with `MOD` and `DIV`.
- **Flowcharts:** the eight symbols, following a choice, and following a loop. Students then draw three: larger of two, a traffic light, and largest of many with a hexagon loop.

Every program and flowchart runs for real, one line or shape at a time, with a second input so the student sees more than one path. The exam questions cover the other common ones: grades with `CASE`, sum of even numbers, triangle type, palindrome, power, parking fee, and Fibonacci.

## Module 3: Loops, functions & recursion

- Move from paper algorithms to `if`/`elif`/`else`, `for` with `range`, and `while`. Practice conditions, accumulation, and spotting an off-by-one error.
- Choose Python data structures by what they do: strings, lists, tuples, sets, and dictionaries; include NumPy arrays as their own lesson. Make the differences visible with a short input/output example.
- Decompose a problem into functions, test each part, and cover more than one return value. Use the top three values in a list and merge sort to show which work belongs in each part.
- Trace base cases, progress toward them, and call-stack unwinding. Use the syllabus examples of factorial, Fibonacci, GCD, addition, and digit sum. Include a broken stopping condition the student can fix.

**Checkpoint:** Use functions to build part of the Club Registration Desk, and explain one recursive trace separately. The project doesn't need recursion just to tick a box.

## Module 4: Smart ways to solve problems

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

Give each lesson one idea and one small task. Use everyday words and short sentences, and explain a new term the first time it appears. Say exactly what to do and what the result should look like. Do not wrap the task in a story. Only use code when the idea needs it.

End with what they learned, a quick check that explains every wrong choice, and an exam-style question with a model answer where the topic suits one.

For code tasks, keep the starter program, sample input/output, checks, and reference solution together under one lesson ID. Try the suggested solution, a valid alternative, and one likely mistake. For trace and written tasks, prepare a worked explanation.
