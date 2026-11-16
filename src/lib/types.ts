// Shape of src/lib/data/<code>.json. These files are the verb data source and are edited by hand.

export interface Tense {
  id: string;
  mood: string;
  /** Heading the tense is listed under in the tense picker (e.g. "Tempi composti"). */
  block: string;
  name: string;
  /** false for gerund / participle: one form, no pronoun. */
  personal: boolean;
  /** Shown before the pronoun, e.g. "che" for the Italian congiuntivo. */
  promptPrefix?: string;
  /** Shown before the input, e.g. "no" for the Spanish negative imperative. */
  answerPrefix?: string;
}

export interface Verb {
  inf: string;
  en: string;
  /** Id of one of the language's groups. */
  group: string;
  /** Verb it is conjugated like ("cortar"), if given. */
  model?: string;
  /** Irregular past participle (abrir → abierto). */
  pp?: boolean;
  /** forms[tenseId][person] = accepted answers (the first is the reference form); null = no such form. */
  forms: Record<string, (string[] | null)[]>;
}

export interface LanguageData {
  code: string;
  name: string;
  native: string;
  pronouns: string[];
  /** Verb groups, in display order (e.g. Regular, Irregular, Spelling change…). */
  groups: VerbGroup[];
  tenses: Tense[];
  verbs: Verb[];
}

export interface VerbGroup {
  id: string;
  label: string;
}

export interface LanguageMeta {
  code: string;
  name: string;
  native: string;
}

/** One question: a verb, a tense and a person (index into pronouns, or 0 for non-personal tenses). */
export interface Item {
  key: string;
  verb: Verb;
  tense: Tense;
  person: number;
  pronoun: string;
  answers: string[];
}

export type Grade = 'correct' | 'passable' | 'wrong';

export interface ItemStats {
  /** Selection weight; 1 = neutral. */
  w: number;
  seen: number;
  correct: number;
  passable: number;
  wrong: number;
  last: number;
}

export interface SessionRecord {
  at: number;
  lang: string;
  total: number;
  correct: number;
  passable: number;
  wrong: number;
}

export interface Settings {
  lang: string;
  /** Per language: selected verb group ids (missing = all groups). */
  groups: Record<string, string[]>;
  /** Per language: infinitives the user unticked. */
  excluded: Record<string, string[]>;
  /** Per language: selected tense ids. */
  tenses: Record<string, string[]>;
  count: number;
}
