import { exam2024 } from './exam-2024';
import { exam2025 } from './exam-2025';
import { examMay2025 } from './exam-may-2025';
import { modelPaper } from './model';
import { topics } from './topics';
import type { PastPaper, PastQuestion } from './types';

export * from './types';
export { topics };

/** The newest real exam comes first. */
export const papers: readonly PastPaper[] = [exam2025, examMay2025, exam2024, modelPaper];

export type Asked = { paper: PastPaper; question: PastQuestion };

export const allQuestions: readonly Asked[] = papers.flatMap((paper) => paper.questions.map((question) => ({ paper, question })));

export const topicOf = (id: string) => topics.find((topic) => topic.id === id)!;
export const askedOn = (topic: string) => allQuestions.filter(({ question }) => question.topics.includes(topic));
export const papersWith = (topic: string) => papers.filter(({ questions }) => questions.some((question) => question.topics.includes(topic)));

/** Past questions on the topics that a lesson belongs to. */
export function askedAbout(lesson: string): Asked[] {
  const ids = topics.filter(({ lessons }) => lessons.includes(lesson)).map(({ id }) => id);
  return allQuestions.filter(({ question }) => ids.includes(question.topics[0]));
}

export const paperLink = (paper: string) => `#/papers/${paper}`;
export const questionLink = ({ paper, question }: Asked) => `#/papers/${paper.id}/${question.id}`;
export const topicLink = (id: string) => `#/topics/${id}`;
/** Names a question in the list of things the student knows. */
export const keyOf = ({ paper, question }: Asked) => `${paper.id} ${question.id}`;

/** `9a` is written as “9 a”. */
export const numberOf = ({ id }: PastQuestion) => id.replace(/([abc])$/, ' $1');

/** The two choices for each module in Part B, each with its parts a, b and sometimes c. */
export function partB({ questions }: PastPaper) {
  return [1, 2, 3, 4].map((module) => {
    const inModule = questions.filter((question) => question.module === module);
    const numbers = [...new Set(inModule.map(({ id }) => parseInt(id)))];
    return { module, choices: numbers.map((number) => inModule.filter(({ id }) => parseInt(id) === number)) };
  });
}
