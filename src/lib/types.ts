export type Flashcard = {
  term: string;
  definition: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: string;
};

export type Quiz = {
  questions: QuizQuestion[];
};

export type GeneratedData = {
  flashcards: Flashcard[];
  quiz: Quiz | null;
  conceptMap: string;
  audioLesson?: string | null;
};

export type QuizResult = {
  score: number;
  total: number;
  correctAnswers: number;
  incorrectAnswers: number;
};

export type Message = {
    sender: 'user' | 'bot';
    text: string;
};
