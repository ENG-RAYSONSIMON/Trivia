export type GamePhase =
  | "lobby"
  | "question"
  | "result"
  | "leaderboard";

export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface GameSettings {
  category: number | null;
  difficulty: "easy" | "medium" | "hard" | "";
  amount: number;
}

export interface Question {
  id: string;
  question: string;
  answers: string[];
  correctAnswer: string;
  category: string;
  difficulty: string;
}

export interface RoundState {
  selectedAnswer: string | null;
  hasAnswered: boolean;
  isTimeUp: boolean;
  pointsEarned: number;
  isCorrect: boolean;
}