# First build and mentor preview

[Back to the plan](../README.md)

## What will work in the preview

A mentor opens a link, sees the pixel-art welcome screen, and can begin immediately. The course map shows all four chapters but clearly marks unfinished lessons. The first three lessons share a short story: bring the campus workshop online.

1. **Send a signal** (`send-a-signal`) — Write a `print()` call that displays `Workshop online!`. The terminal shows real Python output. A hint points to the quotation marks without giving away the whole program.
2. **Read the gauge** (`read-the-gauge`) — Given `cells = 3` and `units_per_cell = 4`, use those variables to print the total. Before running, an optional prediction asks what happens when the number of cells changes. Check the sample and a second case using a scaffold that supplies the data to the student's editable code.
3. **Set the lanterns** (`set-the-lanterns`) — Read the requested number of lanterns using `int(input())`. Each lantern needs two batteries; print just the battery count. Run starts with sample input `3` and expected output `6`; Check answer also tries `5` → `10`. Show which case failed and why the output didn't match.

At the end, show one short recap and a way back to the map. A visit with no saved work starts at the beginning. Returning on the same browser restores drafts and progress and gives the student a clear route back to their last lesson.

## Build it in this order

1. **Sketch the three screens at desktop and phone widths.** Choose the layout and one original scene before polishing details. Use the same typography, panels, and button treatments everywhere.
2. **Make one lesson work end to end.** Use React and TypeScript with Vite for the site, CodeMirror for editing, and Pyodide to run real Python in the browser. Start Python on entering the workspace and show a small loading state there. Run code in a Web Worker so an accidental infinite loop can be stopped without freezing the page.
3. **Write the other two lessons as content.** Keep prompts, hints, starter code, and test cases in lesson files in the repo. Give stdin its own field so `input()` works the same on Run and Check answer. For each check case, use a fresh execution context. For these output-based lessons, validate the requested output rather than looking for an exact line of Python. A pass means the cases worked; it doesn't certify how the student solved them.
4. **Connect the chapter and polish the feedback.** Save drafts, the last lesson, and completion in browser storage, per lesson ID. Add the map, recap, and landing so the whole path can be tried without a login. Leave Practice, Build, and Playground out of the preview navigation.
5. **Test locally, then share a static preview.** No accounts, database, or submission service are needed. Use a static host with direct lesson URLs supported. Choose the host when the slice is ready; nothing is deployed or sent to mentors during this planning pass.

## Before showing it to mentors

- Start from a clean browser and finish all three lessons using only what's on screen.
- Try incorrect code, an indentation error, a missing input, and an infinite loop. The editor must keep the draft. After an interrupted run, the next run should work. If Python can't load, students can still read and edit, with a way to retry.
- Check a correct alternative answer. Verify both input cases, navigation after a pass, progress after refresh, and loading a lesson link directly.
- Try the path with keyboard only and on desktop and phone widths. Run and Check answer must remain easy to find, and results need a clear text message. Make the preview usable if animation is turned off.

## Mentor and student review

Give mentors the preview link and the [course plan](course-plan.md). Ask them:

1. Does this sequencing make sense for KTU first-years? What's missing or misleading?
2. Does the balance of short explanations, real code, and feedback suit both the lab and written exam?
3. Which lesson should we build next to validate the harder content: a flowchart trace or a recursion lesson?

Ask a few first-years to try the link without a walkthrough. Watch whether they find the first task, understand the difference between **Run** and **Check answer**, and recover from a wrong result. After the last lesson, give them a similar task with a different story and see whether they know how to start.

**Decision after review:** Fix blockers in the first experience, then make one theory-heavy activity from the feedback. If the same workspace also works for that activity, extend the course chapter by chapter. Build the larger Practice, Build, and Playground sections once there is enough content to make each useful.
