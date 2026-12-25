# Product and page plan

[Back to the plan](../README.md)

## What we're making

A guided coding adventure for one course. **Learn** gives students a path, **Practice** gives them extra problems, **Build** lets them put skills together, and **Playground** is a quiet place to try an idea without being graded.

The launch audience is KTU first-years, including students who have never opened a code editor. A student should be able to start without an account and return to the same spot on the same browser. They can follow the recommended order or jump straight to a topic they need for class.

## The pages

### Welcome — `/` · First build

- One original pixel scene, a short line about learning ATP, and one main button: **Start learning**. On a return visit, the button reads **Continue learning** and opens the last lesson.
- A quieter **See the course** link opens the map. Below the scene, briefly explain what students will do and who the course is for. No sign-up, dashboard, or compulsory intro before the first lesson.
- A short, silent-by-default, skippable entrance scene can come later if it adds character. The first build uses still art and opens the lesson immediately.

### Learn / course map — `/learn` · First build

- Four chapter cards in syllabus order. Each shows its KTU module number, a friendly title, a one-line description, and its status. The next suggested lesson gets one clear **Start** or **Continue** button.
- Open a chapter card to see its lesson list; keep the other cards collapsed so the map stays easy to scan. Show **Completed**, **In progress**, or **Not started** in text, not just as icons or colors.
- In the preview, only the three opening lessons are playable. Label the rest **Planned**; no fake locks, links that go nowhere, or progress totals that count unfinished content.

### Lesson workspace — `/learn/:chapter/:lesson` · First build

- **Top:** Back to map, lesson title, and `Lesson 1 of 3`. No large header or competing menu.
- **Left on desktop:** A short explanation, one example, and a clearly marked **Your task**. A hint opens here on request. The reading panel can scroll while the editor stays in view.
- **Right on desktop:** A Python editor above a terminal. **Run** tries the draft and shows output; **Check answer** checks the task and explains what passed or what to try next. If a lesson needs input, show a labeled **Program input** field alongside Run. Leave the draft intact after a failure.
- **Bottom:** Previous and Next. The suggested next step is emphasized after a pass. Students can always leave through the course map. A finished chapter ends with a short recap in this same workspace.
- **On narrow screens:** Stack instructions, editor, input and actions, then output. Give **Your task** and **View output** jump links so students can move between reading and coding without losing their place. Keep full-size text and controls.
- **Later lesson types:** Reuse the same shell for prediction, step-through diagrams, or written reflection. If a lesson doesn't need Python, give that space to the activity instead of showing an empty editor.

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

The references have two distinct moods: a colorful world on first arrival and a calmer workspace once the student starts writing. Keep that split.

- **World:** One original pixel-art campus at dusk, with a small guide sprite and its own identity. The opening chapter is a quiet campus workshop. Use art strongly on Welcome, as a small chapter illustration on the map, and as a brief completion accent. Don't put scenery behind instructions or code.
- **Workspace palette:** Deep ink background `#0B1020`, panel `#151F34`, editor `#101A2D`, warm text `#F4F1E8`, quiet text `#AEBBD0`. Amber `#FFD166` is for the main action, mint `#83E0B2` for success, and salmon `#FFA5A5` for errors. Pair every outcome with a text label.
- **Type and shape:** A pixel heading face for titles and chapter labels only. Use a readable sans face around 16 px for explanations and a normal monospace face for code. Use stepped borders and a crisp pressed state on main buttons; keep the editor and terminal flat.
- **Spacing:** Use an 8 px spacing rhythm, with roughly 24–32 px of room inside desktop panels and 16 px on phones. One illustration, one task, one main action at a time. Avoid decorative badges and toolbars around the code.
- **Comfort:** Visible keyboard focus, readable feedback, and no required audio, timed interactions, or animation. Success can be a short sprite reaction; reduced-motion users get a still state and the same text.

## References and decisions

- [Codédex Python course](https://www.codedex.io/python): use the chapter-to-exercise structure; for ATP, let students revisit any published chapter without a paywall or progression gate.
- [Codédex Projects](https://www.codedex.io/projects): use the idea of guided projects once there is enough course material to build with.
- Welcome reference (`ref-screenshots`, 11:57:22): one big scene and a clear way to start.
- Intro text and scene (11:57:38 and 11:57:44): one story beat at a time; the student can skip. Save this for later.
- Lesson and scrolled lesson (11:57:57 and 11:58:07): keep the task and feedback in one workspace; keep the editor available while the explanation scrolls. The reference screenshots are local design materials, not app assets.

Completion and the chapter recap are enough game progress for the first build. XP, streaks, avatars, leaderboards, and social features aren't needed to test whether the lessons work.
