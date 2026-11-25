import { promptLabel } from './quiz';
import type { Grade, Item } from './types';

export const REPO_URL = 'https://github.com/xsvgnt/Konjugator3000';
export const ISSUES_URL = `${REPO_URL}/issues`;

/** Link to a new GitHub issue, pre-filled with one quiz question and the answer given. */
export function reportUrl(language: string, item: Item, given: string, grade: Grade): string {
  const person = promptLabel(item);
  const tense = `${item.tense.mood} ${item.tense.name}`;
  const prefix = item.tense.answerPrefix ? `${item.tense.answerPrefix} ` : '';
  const title = `Mistake: ${item.verb.inf} · ${tense}${person ? ` · ${person}` : ''}`;
  const body = [
    `**Language:** ${language}`,
    `**Verb:** ${item.verb.inf}`,
    `**Tense:** ${item.tense.mood} · ${item.tense.name}`,
    ...(person ? [`**Person:** ${person}`] : []),
    `**My answer:** ${prefix}${given.trim()} (graded ${grade})`,
    `**Expected:** ${item.answers.map((a) => prefix + a).join(' / ')}`,
    '',
    "**What's wrong:**",
    ''
  ].join('\n');
  return `${ISSUES_URL}/new?${new URLSearchParams({ title, body })}`;
}
