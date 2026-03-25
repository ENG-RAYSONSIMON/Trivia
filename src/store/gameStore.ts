import { create } from "zustand";
import type {
  GamePhase,
  GameSettings,
  Player,
  Question,
  RoundState,
} from "../types/game";

interface GameState {
  player: Player | null;
  settings: GameSettings;
  questions: Question[];
  currentQuestionIndex: number;
  phase: GamePhase;
  round: RoundState;

  setPlayerName: (name: string) => { success: boolean; message?: string };
  clearPlayer: () => void;
  setSettings: (settings: Partial<GameSettings>) => void;

  setQuestions: (questions: Question[]) => void;
  nextQuestion: () => void;
  setPhase: (phase: GamePhase) => void;

  selectAnswer: (answer: string) => void;
  markTimeUp: () => void;
  resetRound: () => void;

  goToNextStep: () => void;
  resetGame: () => void;
  resetToLobby: () => void;
}

const CORRECT_ANSWER_POINTS = 10;

const initialSettings: GameSettings = {
  category: null,
  difficulty: "",
  amount: 10,
};

const initialRoundState: RoundState = {
  selectedAnswer: null,
  hasAnswered: false,
  isTimeUp: false,
  pointsEarned: 0,
  isCorrect: false,
};

export const useGameStore = create<GameState>((set, get) => ({
  player: null,
  settings: initialSettings,
  questions: [],
  currentQuestionIndex: 0,
  phase: "lobby",
  round: initialRoundState,

  setPlayerName: (name) => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return { success: false, message: "Player name cannot be empty." };
    }

    set({
      player: {
        id: crypto.randomUUID(),
        name: trimmedName,
        score: 0,
      },
    });

    return { success: true };
  },

  clearPlayer: () =>
    set({
      player: null,
    }),

  setSettings: (newSettings) =>
    set((state) => ({
      settings: {
        ...state.settings,
        ...newSettings,
      },
    })),

  setQuestions: (questions) =>
    set({
      questions,
      currentQuestionIndex: 0,
      round: initialRoundState,
    }),

  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: state.currentQuestionIndex + 1,
      round: initialRoundState,
    })),

  setPhase: (phase) => set({ phase }),

  selectAnswer: (answer) =>
    set((state) => {
      if (state.round.hasAnswered || state.round.isTimeUp) {
        return state;
      }

      const currentQuestion = state.questions[state.currentQuestionIndex];

      if (!currentQuestion || !state.player) {
        return state;
      }

      const isCorrect = answer === currentQuestion.correctAnswer;
      const pointsEarned = isCorrect ? CORRECT_ANSWER_POINTS : 0;

      return {
        player: {
          ...state.player,
          score: state.player.score + pointsEarned,
        },
        round: {
          selectedAnswer: answer,
          hasAnswered: true,
          isTimeUp: false,
          pointsEarned,
          isCorrect,
        },
      };
    }),

  markTimeUp: () =>
    set((state) => {
      if (state.round.hasAnswered || state.round.isTimeUp) {
        return state;
      }

      return {
        round: {
          selectedAnswer: null,
          hasAnswered: false,
          isTimeUp: true,
          pointsEarned: 0,
          isCorrect: false,
        },
      };
    }),

  resetRound: () =>
    set({
      round: initialRoundState,
    }),

  goToNextStep: () => {
    const { currentQuestionIndex, questions } = get();
    const isLastQuestion = currentQuestionIndex >= questions.length - 1;

    if (isLastQuestion) {
      set({
        phase: "leaderboard",
      });
      return;
    }

    set((state) => ({
      currentQuestionIndex: state.currentQuestionIndex + 1,
      round: initialRoundState,
      phase: "question",
    }));
  },

  resetGame: () =>
    set((state) => ({
      player: state.player
        ? {
          ...state.player,
          score: 0,
        }
        : null,
      questions: [],
      currentQuestionIndex: 0,
      phase: "lobby",
      round: initialRoundState,
    })),

  resetToLobby: () =>
    set({
      player: null,
      settings: initialSettings,
      questions: [],
      currentQuestionIndex: 0,
      phase: "lobby",
      round: initialRoundState,
    }),
}));