import { module1 } from './module-1';
import { module2 } from './module-2';
import { module4 } from './module-4';
import type { Lesson } from './types';

export * from './types';

export const lessons: readonly Lesson[] = [...module1, ...module2, ...module4];

export const modules = [
  { number: 1, title: 'Problem solving & Python basics', topic: 'Ways to solve a problem, and your first Python programs' },
  { number: 2, title: 'Pseudocode & flowcharts', topic: 'Write and draw the steps before you code' },
  { number: 3, title: 'Loops, functions & recursion', topic: 'Make decisions, repeat work, and break big problems into small ones' },
  { number: 4, title: 'Smart ways to solve problems', topic: 'Brute force, divide and conquer, dynamic programming, greedy and random' },
] as const;

export const moduleOf = (lesson: Lesson) => modules[lesson.module - 1];
export const lessonLink = (id: string) => `#/learn/${id}`;
