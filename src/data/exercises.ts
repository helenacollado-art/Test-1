import { SentenceExercise } from '../types';

export const STEP3_EXERCISES: SentenceExercise[] = [
  {
    id: 's3_1',
    type: 'affirmative',
    prompt: 'She ________ (eat) a delicious pizza last night.',
    blankWord: 'eat',
    correctAnswer: 'ate',
    options: ['ate', 'eated', 'eats'],
    explanation: '"Eat" is an irregular verb. Its past simple form is "ate".',
    hint: 'Els verbs irregulars no segueixen la norma del "-ed".'
  },
  {
    id: 's3_2',
    type: 'affirmative',
    prompt: 'We ________ (go) to the cinema with our classmates yesterday.',
    blankWord: 'go',
    correctAnswer: 'went',
    options: ['went', 'goed', 'gone'],
    explanation: '"Go" is highly irregular. Its past simple form is "went".',
    hint: 'Molt comú, canvia completament de "go" a...'
  },
  {
    id: 's3_3',
    type: 'affirmative',
    prompt: 'My brother ________ (buy) a beautiful guitar last week.',
    blankWord: 'buy',
    correctAnswer: 'bought',
    options: ['bought', 'buyed', 'boughten'],
    explanation: '"Buy" changes to "bought" in the past simple.',
    hint: 'S\'assembla a la forma de "think" (thought) i "bring" (brought).'
  },
  {
    id: 's3_4',
    type: 'affirmative',
    prompt: 'They ________ (see) a big black bird in the garden this morning.',
    blankWord: 'see',
    correctAnswer: 'saw',
    options: ['saw', 'seed', 'seen'],
    explanation: 'The past simple of "see" is "saw". "Seen" is the past participle.',
    hint: 'Compte de no confondre el past simple amb el past participle.'
  },
  {
    id: 's3_5',
    type: 'affirmative',
    prompt: 'I ________ (write) an essay in English for my homework.',
    blankWord: 'write',
    correctAnswer: 'wrote',
    options: ['wrote', 'writed', 'written'],
    explanation: 'The past simple of "write" is "wrote".',
    hint: 'Canvia la lletra "i" per una "o".'
  },
  {
    id: 's3_6',
    type: 'affirmative',
    prompt: 'He ________ (drink) three glasses of milk after the match.',
    blankWord: 'drink',
    correctAnswer: 'drank',
    options: ['drank', 'drunk', 'drinked'],
    explanation: 'The past simple of "drink" is "drank". "Drunk" is the participle.',
    hint: 'Es canvia la "i" per una "a".'
  },
  {
    id: 's3_7',
    type: 'affirmative',
    prompt: 'The student ________ (understand) the teacher\'s instruction.',
    blankWord: 'understand',
    correctAnswer: 'understood',
    options: ['understood', 'understanded', 'understands'],
    explanation: '"Understand" ends with "stand" -> "stood", so it becomes "understood".',
    hint: 'S\'assembla al verb "stand" (stood).'
  }
];

export const STEP4_EXERCISES: SentenceExercise[] = [
  // Easy/Medium - General fill-in-the-blank (including regulars and negatives)
  {
    id: 's4_1',
    type: 'negative',
    prompt: 'I ________ (not like) the movie; it was too long and boring.',
    blankWord: 'not like',
    correctAnswer: "didn't like",
    options: ["didn't like", "didn't liked", "not liked"],
    explanation: 'For negative sentences in past simple, we use "didn\'t" + infinitive.',
    hint: 'Recorda: didn\'t + verb en infinitiu (sense -ed ni canvis).'
  },
  {
    id: 's4_2',
    type: 'interrogative',
    prompt: '________ you ________ (visit) your grandparents last Sunday?',
    blankWord: 'visit',
    correctAnswer: 'Did / visit',
    options: ['Did / visit', 'Did / visited', 'Do / visited'],
    explanation: 'Questions in the past simple start with "Did" followed by the subject and the infinitive form.',
    hint: 'Auxiliar "Did" + verb en infinitiu.'
  },
  {
    id: 's4_3',
    type: 'affirmative',
    prompt: 'Last year, she ________ (study) hard and passed all her exams.',
    blankWord: 'study',
    correctAnswer: 'studied',
    options: ['studied', 'studyed', 'studies'],
    explanation: '"Study" is a regular verb. We change the "y" to "i" and add "-ed".',
    hint: 'Acaba en consonant + "y", per tant canviem la "y" per "i" + "ed".'
  },
  {
    id: 's4_4',
    type: 'negative',
    prompt: 'They ________ (not watch) TV yesterday because they were studying.',
    blankWord: 'not watch',
    correctAnswer: "didn't watch",
    options: ["didn't watch", "don't watch", "didn't watched"],
    explanation: 'We use the auxiliary "didn\'t" + base form ("watch") for negatives.',
    hint: 'L\'auxiliar de passat "didn\'t" ja indica el passat, el verb principal queda net.'
  },
  // Hard - Rephrasing
  {
    id: 's4_rephrase_1',
    type: 'rephrasing',
    prompt: 'Rewrite the sentence in the Past Simple: "She takes the train to Barcelona."',
    originalSentence: 'She takes the train to Barcelona.',
    correctAnswer: 'She took the train to Barcelona.',
    options: [
      'She took the train to Barcelona.',
      'She taked the train to Barcelona.',
      'She did took the train to Barcelona.'
    ],
    explanation: '"Takes" (present) is irregular and becomes "took" in the Past Simple.',
    hint: 'Canvia el verb "takes" per la seva forma irregular en passat.'
  },
  {
    id: 's4_rephrase_2',
    type: 'rephrasing',
    prompt: 'Rewrite into negative Past Simple: "He bought a new laptop yesterday."',
    originalSentence: 'He bought a new laptop yesterday.',
    correctAnswer: "He didn't buy a new laptop yesterday.",
    options: [
      "He didn't buy a new laptop yesterday.",
      "He didn't bought a new laptop yesterday.",
      "He not bought a new laptop yesterday."
    ],
    explanation: 'Negative is formed with "didn\'t" + infinitive of "bought", which is "buy".',
    hint: 'Did\'t + forma base del verb "bought" (comprar).'
  },
  {
    id: 's4_rephrase_3',
    type: 'rephrasing',
    prompt: 'Rewrite into a question (Interrogative): "They went to Paris last summer."',
    originalSentence: 'They went to Paris last summer.',
    correctAnswer: 'Did they go to Paris last summer?',
    options: [
      'Did they go to Paris last summer?',
      'Did they went to Paris last summer?',
      'Went they to Paris last summer?'
    ],
    explanation: 'We make past simple questions using "Did" + subject + infinitive of "went" ("go").',
    hint: 'Comença amb "Did", segueix amb el subjecte i posa el verb "went" en infinitiu.'
  },
  {
    id: 's4_rephrase_4',
    type: 'rephrasing',
    prompt: 'Rewrite in Past Simple: "We do our homework together."',
    originalSentence: 'We do our homework together.',
    correctAnswer: 'We did our homework together.',
    options: [
      'We did our homework together.',
      'We done our homework together.',
      'We doed our homework together.'
    ],
    explanation: 'The past simple of "do" is "did".',
    hint: 'Substitueix "do" per la seva forma de past simple.'
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    type: 'verb-past',
    questionText: 'What is the past simple form of the verb "GO"?',
    options: ['Went', 'Goed', 'Gone', 'Goes'],
    correctAnswer: 'Went',
    explanation: 'The verb "go" has an irregular past simple form: "went". "Gone" is the past participle.',
    hint: 'Molt comú, canvia la paraula per complet.'
  },
  {
    id: 'q2',
    type: 'verb-participle',
    questionText: 'What is the past participle form of the verb "WRITE"?',
    options: ['Written', 'Wrote', 'Writed', 'Writes'],
    correctAnswer: 'Written',
    explanation: 'Write (base form) -> Wrote (past simple) -> Written (past participle).',
    hint: 'Recorda la llista dels tres verbs: write - wrote - ...'
  },
  {
    id: 'q3',
    type: 'sentence-fill',
    questionText: 'Complete: "Last Sunday, I ________ (meet) my friends at the park."',
    options: ['Met', 'Meeted', 'Meet', 'Have met'],
    correctAnswer: 'Met',
    explanation: '"Meet" is irregular. Its past simple form is "met" (with one "e").',
    hint: 'Es treu una "e" del verb d\'origen.'
  },
  {
    id: 'q4',
    type: 'sentence-fill',
    questionText: 'Complete: "We ________ (not buy) the tickets because they were too expensive."',
    options: ["didn't buy", "didn't bought", "don't buy", "not bought"],
    correctAnswer: "didn't buy",
    explanation: 'The negative past simple is "didn\'t" + base form of the verb.',
    hint: ' didn\'t + infinitiu.'
  },
  {
    id: 'q5',
    type: 'sentence-fill',
    questionText: 'Complete: "________ they ________ (enjoy) the concert last Saturday?"',
    options: ['Did / enjoy', 'Did / enjoyed', 'Do / enjoy', 'Did / enjoys'],
    correctAnswer: 'Did / enjoy',
    explanation: 'Past simple questions are formed with: Did + subject + infinitive verb ("enjoy").',
    hint: 'Auxiliar "Did" al principi + verb net.'
  },
  {
    id: 'q6',
    type: 'verb-past',
    questionText: 'What are the past simple forms of the verb "BE"?',
    options: ['was/were', 'been', 'was', 'were'],
    correctAnswer: 'was/were',
    explanation: '"Be" has two past simple forms depending on the pronoun: "was" (I/he/she/it) and "were" (you/we/they).',
    hint: 'És l\'únic verb que té dues formes diferents en passat simple.'
  },
  {
    id: 'q7',
    type: 'rephrasing',
    questionText: 'Turn into negative Past Simple: "She read a book last night."',
    options: [
      "She didn't read a book last night.",
      "She didn't readed a book last night.",
      "She not read a book last night.",
      "She didn't wrote a book last night."
    ],
    correctAnswer: "She didn't read a book last night.",
    explanation: '"Read" has the same spelling in infinitive and past simple (although pronounced [red]). Negative is "didn\'t read".',
    hint: 'Utilitza l\'auxiliar "didn\'t" + infinitiu "read".'
  },
  {
    id: 'q8',
    type: 'sentence-fill',
    questionText: 'Complete: "My grandmother ________ (make) a delicious chocolate cake yesterday."',
    options: ['made', 'maked', 'make', 'makes'],
    correctAnswer: 'made',
    explanation: 'The past simple of the irregular verb "make" is "made".',
    hint: 'Canvia la "k" per una "d".'
  },
  {
    id: 'q9',
    type: 'rephrasing',
    questionText: 'Rewrite in Past Simple: "He speaks English fluently."',
    options: [
      'He spoke English fluently.',
      'He speaked English fluently.',
      'He spoken English fluently.',
      'He did spoke English fluently.'
    ],
    correctAnswer: 'He spoke English fluently.',
    explanation: 'The past simple of "speak" is "spoke".',
    hint: 'Substitueix "speaks" per "spoke".'
  },
  {
    id: 'q10',
    type: 'sentence-fill',
    questionText: 'Complete: "I ________ (lose) my keys on my way to school yesterday."',
    options: ['lost', 'losed', 'loose', 'losted'],
    correctAnswer: 'lost',
    explanation: '"Lose" is irregular and becomes "lost" in past simple.',
    hint: 'Canvia la "e" de "lose" per una "t".'
  },
  {
    id: 'q11',
    type: 'verb-participle',
    questionText: 'What is the past participle form of the verb "DRINK"?',
    options: ['drunk', 'drank', 'drinked', 'drunken'],
    correctAnswer: 'drunk',
    explanation: 'drink (base form) -> drank (past simple) -> drunk (past participle).',
    hint: 'Acaba en "-u-n-k".'
  },
  {
    id: 'q12',
    type: 'rephrasing',
    questionText: 'Turn into interrogative: "He saw a ghost in the corridor."',
    options: [
      'Did he see a ghost in the corridor?',
      'Did he saw a ghost in the corridor?',
      'Saw he a ghost in the corridor?',
      'Did saw he a ghost in the corridor?'
    ],
    correctAnswer: 'Did he see a ghost in the corridor?',
    explanation: 'Interrogatives use "Did" + subject + infinitive of "saw" ("see").',
    hint: 'Recorda canviar el verb "saw" de passat a la seva forma infinitiva "see".'
  }
];
