import { describe, expect, it } from 'vitest';
import { ISSUES_URL, reportUrl } from './report';
import type { Item } from './types';

const item: Item = {
  key: 'hablar|imp-negativo|1',
  verb: { inf: 'hablar', en: 'to speak', group: 'regular', forms: {} },
  tense: { id: 'imp-negativo', mood: 'Imperativo', block: 'Imperativo', name: 'Negativo', personal: true, answerPrefix: 'no' },
  person: 1,
  pronoun: 'tú',
  answers: ['hables']
};

describe('reportUrl', () => {
  it('opens a new issue with the question filled in', () => {
    const url = new URL(reportUrl('Spanish', item, ' hablas ', 'wrong'));
    expect(`${url.origin}${url.pathname}`).toBe(`${ISSUES_URL}/new`);
    expect(url.searchParams.get('title')).toBe('Mistake: hablar · Imperativo Negativo · tú');
    const body = url.searchParams.get('body')!;
    expect(body).toContain('**Language:** Spanish');
    expect(body).toContain('**Person:** tú');
    expect(body).toContain('**My answer:** no hablas (graded wrong)');
    expect(body).toContain('**Expected:** no hables');
  });

  it('leaves out the person for non-personal forms', () => {
    const gerund: Item = { ...item, tense: { id: 'gerundio', mood: 'Formas no personales', block: 'Formas no personales', name: 'Gerundio', personal: false }, pronoun: '', answers: ['hablando'] };
    const url = new URL(reportUrl('Spanish', gerund, 'hablado', 'wrong'));
    expect(url.searchParams.get('title')).toBe('Mistake: hablar · Formas no personales Gerundio');
    expect(url.searchParams.get('body')).not.toContain('Person');
  });
});
