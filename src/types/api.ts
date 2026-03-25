export interface TriviaApiResponse {
  response_code: number;
  results: TriviaApiQuestion[];
}

export interface TriviaApiQuestion {
  category: string;
  type: "multiple";
  difficulty: "easy" | "medium" | "hard";
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface Category {
  id: number;
  name: string;
}

export interface CategoryResponse {
  trivia_categories: Category[];
}
