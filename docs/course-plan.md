# Course plan

[Back to the plan](../README.md)

The KTU B.Tech 2024 syllabus for **UCEST105: Algorithmic Thinking with Python** is the source for coverage. Lessons follow the syllabus order. Each title is the name used in the syllabus or the exam, with a plain phrase below it. Everything below is built.

## Module 1: Problem solving & Python basics

Built, 21 lessons.

- **Problem-solving strategies:** well-defined and ill-defined problems, trial and error, heuristics, guess and check, working backwards, means-ends analysis with the Tower of Hanoi, backtracking, and choosing a strategy.
- **Problem-solving process:** the computer as a model of computation and the instruction cycle, then the six steps from understanding a problem to evaluating the solution.
- **Python basics:** output, variables and naming, data types, input, `sep` and `end`, division and remainder, precedence, comparing and logical operators, the `math` module, bitwise operators, and testing and debugging.

## Module 2: Pseudocode & flowcharts

Built, 20 lessons.

- **Pseudocode:** what it is and why we use it, sequence, `IF` and `ELSE`, `ELSE IF`, `CASE`, `FOR`, `WHILE`, `REPEAT-UNTIL`, and choosing a loop. Students then write four programs from pieces: smallest of three, factorial, largest of many, and an average that stops at zero. The last lesson reverses a number with `MOD` and `DIV`.
- **Flowcharts:** the eight symbols, following a choice, and following a loop. Students then draw three: larger of two, a traffic light, and largest of many with a hexagon loop.

Every program and flowchart runs for real, one line or shape at a time, with a second input so the student sees more than one path. The exam questions cover the other common ones: grades with `CASE`, sum of even numbers, triangle type, palindrome, power, parking fee, and Fibonacci.

## Module 3: Loops, functions & recursion

Built, 29 lessons.

- **Conditions and loops in Python:** `if`, `elif`, `range`, `for`, `while`, `break`, `continue` and `pass`, and loops inside loops.
- **Lists, strings and dictionaries:** lists and slicing, strings and palindromes, dictionaries, tuples, sets, and NumPy arrays.
- **Functions and decomposition:** breaking up a big job, why we use modules, parameters and `return`, and returning more than one value.
- **Recursion:** the base case, the call stack, circularity, digit sum, addition, GCD, the Fibonacci tree, and recursion compared with a loop.

## Module 4: Computational approaches to problem solving

Built, 22 lessons.

- **Brute force:** the padlock, guessing a password, and checking every pair.
- **Divide and conquer:** the largest number by halves, merging, merge sort, binary search, and good and bad points.
- **Dynamic programming:** repeated work, memoization, tabulation, climbing stairs, and a comparison with recursion.
- **Greedy:** the day planner, coins, filling a bag, and when greedy fails.
- **Randomized approaches:** coupon collector, hat check, estimating pi, and Python's `random` module.

The syllabus keeps this module introductory, so it uses pictures and steps, with no long programs.

## Lab

Built, 18 experiments, following the syllabus list. The student writes and submits Python for each. Experiments 16 and 17 use more than one file.

## Practice

Built: 2 mock exams and 4 flashcard decks.

- **Mock exams:** a full exam (60 marks, 2 hours 30 minutes) and Part A only (24 marks, 1 hour). Each one draws a new set of real past questions in the exam pattern. Students write on paper, then tick what they wrote against the model answer and see which topics to revise.
- **Flashcards:** one deck for each module, 72 cards in all. Each card is a past question cut down to the part that gets the marks, with a link to the full answer. Cards the student did not know come back at the end.

## Previous papers

Built, in `src/exam`: December 2025, May 2025 (supplementary), December 2024, and the model paper. The questions are typed out. The question papers and the two official answer keys are PDFs in `public/papers`, except the model paper. We wrote the answers. May 2025 and December 2024 are checked with the KTU keys. A teacher or a senior should still check December 2025 and the model paper. Series test papers can be added later.

Each question names its topics, and each topic names its lessons. The pages use this to link questions, notes, and lessons. Tests check the marks and run the pseudocode, flowcharts, and Python in the answers.

Only say that a topic **was asked**. Never say that it will come.

## How to write a lesson

Give each lesson one idea and one small task. Use everyday words and short sentences, and explain a new term the first time it appears. Say exactly what to do and what the result should look like. Do not wrap the task in a story. Only use code when the idea needs it.

End with what they learned, a quick check that explains every wrong choice, and an exam-style question with a model answer where the topic suits one.

For code tasks, keep the starter program, sample input/output, checks, and reference solution together under one lesson ID. Try the suggested solution, a valid alternative, and one likely mistake. For trace and written tasks, prepare a worked explanation.
