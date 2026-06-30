export interface IrregularVerb {
  baseForm: string;       // e.g. "be"
  pastSimple: string;     // e.g. "was/were"
  pastParticiple: string; // e.g. "been"
  translation: string;    // e.g. "ser o estar" (Catalan)
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface VerbBlock {
  id: string;
  name: string; // e.g. "Verbs A - D"
  verbs: IrregularVerb[];
}

export type ExerciseType = 'affirmative' | 'negative' | 'interrogative' | 'rephrasing';

export interface SentenceExercise {
  id: string;
  type: ExerciseType;
  prompt: string;        // e.g. "She _____ (eat) an apple yesterday." or "Rewrite: 'I buy a new book' in past simple."
  originalSentence?: string; // For rephrasing
  blankWord?: string;    // e.g. "eat"
  correctAnswer: string;  // e.g. "ate"
  options: string[];      // e.g. ["ate", "eated", "eats"]
  explanation: string;   // Catalan/English feedback: e.g. "Eat is irregular: eat -> ate."
  hint: string;
}

export interface StudentProgress {
  name: string;
  score: number;
  streak: number;
  unlockedBlocks: string[];
  lastActiveDate: string;
  verbMemorizedCount: number;
}
