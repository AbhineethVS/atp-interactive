# Product and page plan

[Back to the plan](../README.md)

## What we're making

A revision site for one subject. Students open it before the exam to look at previous papers, revise a topic, or clear up one idea. They are KTU first-years, and nobody needs an account.

## The pages

- **Revise (`#/`):** the previous papers, the topics asked in every paper, and all topics in a drop-down for each module. Labels show which papers asked each topic.
- **Paper (`#/papers/2024`):** the whole paper, with Part A, then Part B by module. Buttons at the top download the PDF and the answer key.
- **Question (`#/papers/2024/9a`):** the question on the left and the answer on the right. The answer stays closed until the student asks for it. **I can answer this** keeps count of what is done.
- **Topic (`#/topics/recursion`):** the definition, notes, and how to write it in the exam on the left. Past questions and lessons are on the right.
- **Concepts (`#/concepts`):** the lessons by module, with the lab last.
- **Lesson (`#/learn/merge-sort`):** the idea on the left and something to try on the right. Nothing is locked, and Next turns yellow when the activity is done. Key points, a quick check, and past questions are below the text.
- **Practice (`#/practice`):** mock exams and flashcards, both made from past questions. There are no multiple-choice rounds, because the exam has none. A flashcard fills the screen and flips to show the answer.

On phones, the two sides are stacked, and an answer comes straight after its question.

## Pixel art with room to read

The whole site follows the calm, full-window look of the Codédex lesson screen.

- **Almost no illustrations.** The pixel character comes from the heading font, icons, buttons, and a short burst of pixels when a lesson is finished. The one picture is behind the home page heading: a pixel sunset where the buildings sort themselves by height. It is drawn in code, so there is no video to download.
- **Palette:** Near-black background `#020617`, slate bars `#1E293B`, navy editor `#002451`, white text. Yellow `#FACC15` moves the student forward, blue `#0C8CE9` submits, lime `#A3E635` is success, and pink `#FDA4AF` is for errors. Pair every outcome with a text label.
- **Type and shape:** Bitcount Single (square pixels) for titles and buttons, Mulish at 16 px for reading, JetBrains Mono for code. Buttons are notched plates that sink when pressed; panels are flat and meet edge to edge.
- **Spacing:** 24 px inside desktop panels and 16 px on phones. No margins around the workspace, and no decorative badges or extra labels.
- **Comfort:** Visible keyboard focus, readable feedback, and no required audio, timed interactions, or animation. Success can be a short sprite reaction; reduced-motion users get a still state and the same text.

## References and decisions

- [Codédex Python course](https://www.codedex.io/python): use the chapter-to-exercise structure; for ATP, let students revisit any published chapter without a paywall or progression gate.
- [Codédex Projects](https://www.codedex.io/projects): guided projects are not needed for exam revision.
- Codédex welcome screen: one big scene and a clear way to start.
- Codédex intro text and scene: not used. A story on top of the task made the exercises harder to understand.
- [SAC Learn ATP course](https://saclearn.ksucet.in/courses/atp/): match its coverage and its habit of animating each algorithm. Write our own explanations, questions, and animations.
- Codédex lesson screen: keep the task and feedback in one workspace; keep the editor available while the explanation scrolls.

Completion is enough game progress for the first build. XP, streaks, avatars, leaderboards, and social features aren't needed to test whether the lessons work.
