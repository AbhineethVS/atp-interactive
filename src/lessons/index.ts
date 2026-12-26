import { flashcards } from './flashcards';
import { lab } from './lab';
import { module1 } from './module-1';
import { module2 } from './module-2';
import { module3 } from './module-3';
import { module4 } from './module-4';
import type { Lesson } from './types';

export * from './types';

export const lessons: readonly Lesson[] = [...module1, ...module2, ...module3, ...module4, ...lab, ...flashcards];

export const modules = [
  { number: 1, mark: '1', label: 'Module 1', title: 'Problem solving & Python basics' },
  { number: 2, mark: '2', label: 'Module 2', title: 'Pseudocode & flowcharts' },
  { number: 3, mark: '3', label: 'Module 3', title: 'Loops, functions & recursion' },
  { number: 4, mark: '4', label: 'Module 4', title: 'Computational approaches to problem solving' },
  { number: 5, mark: 'lab', label: 'Lab', title: 'Lab experiments' },
  { number: 6, mark: 'practice', label: 'Practice', title: 'Quick practice' },
] as const;

export const moduleOf = (lesson: Lesson) => modules[lesson.module - 1];
export const lessonLink = (id: string) => `#/learn/${id}`;

/** The lessons of a module, grouped by topic and in order. */
export function topicsOf(module: number) {
  const topics: { topic: string; lessons: Lesson[] }[] = [];
  for (const lesson of lessons) {
    if (lesson.module !== module) continue;
    const last = topics[topics.length - 1];
    if (last?.topic === lesson.topic) last.lessons.push(lesson);
    else topics.push({ topic: lesson.topic, lessons: [lesson] });
  }
  return topics;
}
