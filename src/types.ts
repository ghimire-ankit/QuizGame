export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number; // 0-indexed index of correct option
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
}

export interface QuizConfig {
  username: string;
  category: string; // 'all' or specific category name
  difficulty: 'all' | 'easy' | 'medium' | 'hard';
  questionCount: number;
}

export interface QuizResult {
  id: string;
  username: string;
  date: string; // ISO String
  category: string;
  difficulty: string;
  score: number;
  totalQuestions: number;
  timeSpent: number; // in seconds
}

export interface QuizState {
  config: QuizConfig | null;
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: { [questionId: string]: number }; // questionId -> selectedIndex
  timeTaken: { [questionId: string]: number }; // questionId -> seconds spent
  isCompleted: boolean;
  score: number;
}
