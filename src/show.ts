import type { Box, SceneStep, Tone } from './lessons';
import type { Ask } from './step-player';

/** A typed answer. */
export const typed = (prompt: string, answer: string | number, hint: string): Ask => ({ prompt, answer: String(answer), hint });
/** An answer picked from buttons. */
export const choice = (prompt: string, options: (string | number)[], answer: string | number, hint: string): Ask =>
  ({ prompt, options: options.map(String), answer: String(answer), hint });

/** Squares for a list. `tones` colours some of them by position. */
export const boxes = (items: readonly (string | number)[], tones: Record<number, Tone> = {}, numbered = false): Box[] =>
  items.map((item, i) => ({ text: String(item), tone: tones[i], ...(numbered && { above: String(i) }) }));

/** Python shows whole numbers in a list like this. */
export const listText = (items: readonly (string | number)[]) => `[${items.join(', ')}]`;

/** Builds the steps of a scene. Change what is on the stage, then `say` something to save it as a step. */
export class Show {
  steps: SceneStep[] = [];
  line?: number;
  rows: SceneStep['rows'] = [];
  stack: SceneStep['stack'] = [];
  tree: SceneStep['tree'] = [];
  values: SceneStep['values'] = {};
  output: string[] = [];

  say(say: string, ask?: Ask) {
    const { line, rows, stack, tree, values, output } = this;
    this.steps.push(structuredClone({ say, ask, line, rows, stack, tree, values, output }));
    return this;
  }

  /** Moves to a line of code, then says something. */
  at(line: number, say: string, ask?: Ask) {
    this.line = line;
    return this.say(say, ask);
  }

  set(name: string, value: string | number) {
    this.values[name] = String(value);
    return this;
  }

  print(value: string | number) {
    this.output.push(String(value));
    return this;
  }
}

/** Runs a script on a new stage and returns its steps. */
export function show(play: (stage: Show) => void): SceneStep[] {
  const stage = new Show();
  play(stage);
  return stage.steps;
}
