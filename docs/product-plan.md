# Product and page plan

[Back to the plan](../README.md)

## What we're making

A guided course for one subject, with more theory and algorithms than code. **Learn** gives students a path, **Practice** gives them extra problems, **Build** lets them put skills together, and **Playground** is a quiet place to try an idea without being graded.

The launch audience is KTU first-years, including students who have never opened a code editor. A student should be able to start without an account and return to the same spot on the same browser. They can follow the recommended order or jump straight to a topic they need for class.

## The pages

### Course page — `/` · First build

- A large title, one line about the course, and one main button: **Start learning**. On a return visit, the button reads **Continue learning** and opens the last lesson. The chapter list follows on the same page. The only picture is a row of pixel bars that sort themselves once.

### Module list — on the course page · First build

- The four syllabus modules in order, then the lab and revision. Each is a drop-down with topics, and each topic is a drop-down with its exercises. All are closed on a first visit; later, the place where the student stopped is open.
- The next suggested lesson gets the blue **Start** button; finished lessons say **Done**. No locks.

### Lesson — `#/learn/:lesson` · First build

- **Frame:** The lesson fills the window with a slim header (breadcrumb, progress, Course map) and footer. Only the panes scroll, and the dividers between them can be dragged.
- **Left on desktop:** **Learn** explains one idea in a few short sentences. **Your turn** says exactly what to do. After the activity, **What you learned**, a **Quick check**, and, where it fits, **Exam practice** with a model answer open below.
- **Right, lessons with code:** A Python editor above a terminal. **Run** tries the draft and shows output; **Submit answer** checks the task and explains what passed or what to try next. If a lesson needs input, show a labeled **Input** field alongside Run. Every error says what happened, then what to try. Leave the draft intact after a failure.
- **Right, lessons without code:** A picture above **What is happening**. The student moves one step at a time, or presses Play, and the lesson stops to ask what comes next.
- **Bottom:** Previous and Next. The suggested next step is emphasized after a pass. Students can always leave through the course map.
- **On narrow screens:** Stack the text and the activity, with a **Jump to activity** link. The current step stays in view while the picture scrolls. Keep full-size text and controls.

### Practice — `/practice` and `/practice/:exercise` · After preview

- Show a short list filtered by module. Categories: **Code**, **Trace**, and **Explain**. Each card says what skill it practises and whether the student has attempted it.
- The exercise page reuses the lesson layout but gives less guidance. Examples: fix a loop, trace a flowchart branch, or draft a short exam answer and compare it with a marking guide. Progress here doesn't block Learn.

### Build — `/build` and `/build/:project` · After preview

- Start with one guided project card: **Club Registration Desk**, a small terminal program using conditions, loops, and functions. Show prerequisites, what the program should do, and a starter file.
- Inside: a brief, a checklist of small milestones, sample inputs/outputs, and the same editor. Save the draft locally and let students download their `.py` file. No public project gallery or submissions portal in the initial course.

### Playground — `/playground` · After preview

- A clean editor and terminal with optional input, **Run**, and **Reset**. No tasks, scores, or required steps. Keep its saved scratch file separate from lesson drafts.
- Later, offer **Open a copy in Playground** from a lesson so students can experiment without overwriting their work.

## Pixel art with room to read

The whole site follows the calm, full-window look of the Codédex lesson screen.

- **Almost no illustrations.** The pixel character comes from the heading font, icons, buttons, the sorting bars, and a short burst of pixels when a lesson is finished.
- **Palette:** Near-black background `#020617`, slate bars `#1E293B`, navy editor `#002451`, white text. Yellow `#FACC15` moves the student forward, blue `#0C8CE9` submits, lime `#A3E635` is success, and pink `#FDA4AF` is for errors. Pair every outcome with a text label.
- **Type and shape:** Bitcount Single (square pixels) for titles and buttons, Mulish at 16 px for reading, JetBrains Mono for code. Buttons are notched plates that sink when pressed; panels are flat and meet edge to edge.
- **Spacing:** 24 px inside desktop panels and 16 px on phones. No margins around the workspace, and no decorative badges or extra labels.
- **Comfort:** Visible keyboard focus, readable feedback, and no required audio, timed interactions, or animation. Success can be a short sprite reaction; reduced-motion users get a still state and the same text.

## References and decisions

- [Codédex Python course](https://www.codedex.io/python): use the chapter-to-exercise structure; for ATP, let students revisit any published chapter without a paywall or progression gate.
- [Codédex Projects](https://www.codedex.io/projects): use the idea of guided projects once there is enough course material to build with.
- Welcome reference (`ref-screenshots`, 11:57:22): one big scene and a clear way to start.
- Intro text and scene (11:57:38 and 11:57:44): not used. A story on top of the task made the exercises harder to understand.
- [SAC Learn ATP course](https://saclearn.ksucet.in/courses/atp/): match its coverage and its habit of animating each algorithm. Write our own explanations, questions, and animations.
- Lesson and scrolled lesson (11:57:57 and 11:58:07): keep the task and feedback in one workspace; keep the editor available while the explanation scrolls. The reference screenshots are local design materials, not app assets.

Completion is enough game progress for the first build. XP, streaks, avatars, leaderboards, and social features aren't needed to test whether the lessons work.
