import type { CodeLesson } from './lessons';
import type { CaseResult, PythonError } from './python-protocol';

/** Plain-language feedback. Text in backticks is shown as code. */
export type Advice = { what: string; fix: string };

const knownNames = ['print', 'input', 'int', 'float', 'str', 'len', 'range', 'list', 'set', 'dict', 'sum', 'min', 'max', 'sorted', 'True', 'False', 'None'];

export function explainError({ type, message, line }: PythonError, script: string): Advice {
  const source = (script.split('\n')[(line ?? 0) - 1] ?? '').trim();

  if (type === 'TooMuchOutput') return { what: 'Your code printed too much.', fix: 'Print fewer lines, and check that any loop stops.' };

  if (type === 'IndentationError' || type === 'TabError') {
    if (message.includes('after function definition') && !/^\s/.test(script.split('\n')[(line ?? 1) - 1] ?? '')) {
      return { what: 'The function above this line is empty.', fix: 'Write the lines inside the function, with 4 spaces before each one.' };
    }
    return message.includes('expected an indented block')
      ? { what: 'This line belongs inside the line above it.', fix: 'Add 4 spaces at the start of this line.' }
      : { what: 'The spaces at the start of this line are wrong.', fix: 'Remove the extra spaces so it lines up with the other lines.' };
  }

  if (type === 'SyntaxError') {
    if (/[“”‘’]/.test(source)) return { what: 'These are curly quotes. Python does not understand them.', fix: 'Delete them and type straight quotes: `"`' };
    if (message.includes('unterminated')) return { what: 'Your text has an opening quote but no closing quote.', fix: 'Add a quote where the text ends.' };
    if (message.includes('was never closed')) return { what: 'You opened a bracket but did not close it.', fix: 'Add `)` at the end of the line.' };
    if (message.includes('unmatched')) return { what: 'There is one closing bracket too many.', fix: 'Remove the extra bracket.' };
    if (/^else\s+if\b/.test(source)) return { what: 'Python has a shorter word for “else if”.', fix: 'Write `elif` instead of `else if`' };
    if (message.includes("instead of '='")) return { what: 'One `=` gives a value to a variable. It does not compare.', fix: 'To check if two things are equal, use two of them: `==`' };
    if (message.includes("expected ':'")) return { what: 'This line needs a colon at the end.', fix: 'Add `:` at the end of the line.' };

    const words = source.match(/^print\s*\(?\s*([^"'()]*[A-Za-z][^"'()]*?)\s*\)?$/i)?.[1];
    if (words) return { what: 'Text needs quotes around it.', fix: `Write \`print("${words}")\`` };
    if (/^print\s+["']/i.test(source)) return { what: '`print` needs brackets.', fix: `Write \`print(${source.replace(/^print\s+/i, '')})\`` };
    if (/^[A-Za-z][^"'()=]*$/.test(source)) return { what: 'Python does not know what to do with these words.', fix: `To show text, write \`print("${source}")\`` };
    return { what: 'Python cannot read this line.', fix: 'Look for a missing quote, bracket or comma. Compare it with the example.' };
  }

  if (type === 'NameError') {
    const name = message.match(/name '(.+?)'/)?.[1] ?? '';
    if (name === 'math') return { what: 'Python does not know `math` yet.', fix: 'Add `import math` as the first line.' };
    if (name === 'np') return { what: 'Python does not know `np` yet.', fix: 'Add `import numpy as np` as the first line.' };
    const known = knownNames.find((word) => word.toLowerCase() === name.toLowerCase());
    if (known) return { what: `Capital letters matter. Python knows \`${known}\`, not \`${name}\`.`, fix: `Change \`${name}\` to \`${known}\`` };
    if (new RegExp(`^print\\s*\\(\\s*${name}\\s*\\)$`).test(source)) {
      return { what: `Python thinks \`${name}\` is a variable, but there is no variable with that name.`, fix: `If it is text, add quotes: \`print("${name}")\`. If it is a variable, check the spelling.` };
    }
    return { what: `Python does not know the name \`${name}\`.`, fix: 'Check the spelling. If it is a variable, give it a value on an earlier line.' };
  }

  if (type === 'AttributeError' && message.includes("module 'math'")) {
    const tool = message.match(/attribute '(.+?)'/)?.[1] ?? '';
    return { what: `The \`math\` module has no tool called \`${tool}\`.`, fix: 'Check the spelling. The square root is `math.sqrt()`' };
  }
  if (type === 'ImportError') return { what: 'That name is not in the module.', fix: 'Check the spelling, with capital and small letters.' };
  if (type === 'AttributeError') {
    const [, file, missing] = message.match(/^module '(.+?)' has no attribute '(.+?)'/) ?? [];
    if (file) return { what: `The module \`${file}\` has nothing called \`${missing}\`.`, fix: `Check the spelling. If you wrote the module yourself, it needs \`def ${missing}\`` };
    const [, thing, tool] = message.match(/^'(.+?)' object has no attribute '(.+?)'/) ?? [];
    if (thing === 'list') return { what: `A list has no tool called \`${tool}\`.`, fix: 'Check the spelling. To add an item to a list, use `append()`' };
    if (thing) return { what: `\`${tool}\` does not work here.`, fix: 'Check the spelling, and check what comes before the dot.' };
  }
  if (type === 'ModuleNotFoundError') return { what: 'Python cannot find that module.', fix: 'Check the spelling. For the maths tools, write `import math`' };
  if (type === 'RecursionError') return { what: 'The function calls itself again and again, and never stops.', fix: 'Check that it has a base case, and that every call gets closer to it.' };
  if (type === 'IndexError') return { what: 'That position is not in the list.', fix: 'Counting starts at 0. A list of 3 items has the positions 0, 1 and 2.' };
  if (type === 'KeyError') return { what: 'That key is not in the dictionary.', fix: 'Check the spelling. You can also use `.get()`, which does not give an error.' };
  if (type === 'TypeError' && message.includes('item assignment')) return { what: 'You cannot change a part of this. Text and tuples cannot be changed.', fix: 'Make a new one, or use a list.' };
  if (type === 'TypeError' && message.includes('NoneType')) return { what: 'A function gave nothing back, and your code tried to use it.', fix: 'Check that the function uses `return`, not just `print`' };
  if (type === 'TypeError' && message.includes('required positional argument')) return { what: 'You called a function with too few values.', fix: 'Count the names in the brackets of the function. Give one value for each.' };
  if (type === 'TypeError' && /takes .* positional argument/.test(message)) return { what: 'You called a function with too many values.', fix: 'Count the names in the brackets of the function. Give one value for each.' };
  if (type === 'TypeError' && /\bstr\b/.test(message)) return { what: 'You are doing maths with text.', fix: 'Turn the text into a number first, with `int()`' };
  if (type === 'ValueError' && message.includes('int()')) return { what: '`int()` only works with whole numbers, and it got something else.', fix: 'Type a whole number in the Input box, like 4.' };
  if (type === 'EOFError') return { what: 'Your code asked for input, but the Input box is empty.', fix: 'Type a number in the Input box, then run it again.' };
  if (type === 'ZeroDivisionError') return { what: 'Your code divided by zero, which is not possible.', fix: 'Check the number after `/`' };
  return { what: 'Python stopped on this line.', fix: 'Compare it with the example and check each word.' };
}

const squash = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/** Explains why a program that ran did not pass, or returns undefined when it did. */
export function explainAnswer(lesson: CodeLesson, script: string, { input, output, expected, passed }: CaseResult): Advice | undefined {
  const advice = lesson.advise?.(script, output, expected);
  if (passed) return advice ? { what: 'Almost there.', fix: advice } : undefined;

  if (!script.replace(/#.*$/gm, '').trim()) return { what: 'There is no code yet.', fix: 'Write your code under the line that starts with `#`' };
  if (!output) return { what: 'Your code ran, but it did not show anything.', fix: 'Use `print()` to show the answer.' };
  const what = input === undefined ? 'Your code ran, but the answer is different.' : `When the user types ${input.split('\n').join(' and ')}, the answer is not right.`;
  if (advice) return { what, fix: advice };
  if (output.toLowerCase() === expected.toLowerCase()) return { what: 'So close! Only the capital letters are different.', fix: `Write it exactly like this: \`${expected}\`` };
  if (squash(output) === squash(expected)) return { what: 'So close! Only a space or a symbol is different.', fix: `Write it exactly like this: \`${expected}\`` };
  if (output.includes(expected)) return { what: 'The right answer is there, but so is something extra.', fix: `Print only \`${expected}\`` };
  return { what, fix: 'Compare the two boxes below, then change your code.' };
}
