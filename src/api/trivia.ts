import type {
    CategoryResponse,
    TriviaApiQuestion,
    TriviaApiResponse,
} from "../types/api";
import type { GameSettings, Question } from "../types/game";
import { decodeHtmlEntities } from "../utils/decodeHtml";
import { shuffleArray } from "../utils/shuffle";

const TRIVIA_BASE_URL = "https://opentdb.com";

export async function fetchCategories() {
    const response = await fetch(`${TRIVIA_BASE_URL}/api_category.php`);

    if (!response.ok) {
        throw new Error("Failed to fetch trivia categories.");
    }

    const data: CategoryResponse = await response.json();
    return data.trivia_categories;
}

function transformTriviaQuestion(apiQuestion: TriviaApiQuestion): Question {
    const decodedCorrectAnswer = decodeHtmlEntities(apiQuestion.correct_answer);
    const decodedIncorrectAnswers = apiQuestion.incorrect_answers.map((answer) =>
        decodeHtmlEntities(answer)
    );

    const allAnswers = shuffleArray([
        decodedCorrectAnswer,
        ...decodedIncorrectAnswers,
    ]);

    return {
        id: crypto.randomUUID(),
        question: decodeHtmlEntities(apiQuestion.question),
        answers: allAnswers,
        correctAnswer: decodedCorrectAnswer,
        category: decodeHtmlEntities(apiQuestion.category),
        difficulty: apiQuestion.difficulty,
    };
}

function buildQuestionsUrl(settings: GameSettings): string {
    const params = new URLSearchParams({
        amount: String(settings.amount),
        type: "multiple",
    });

    if (settings.category) {
        params.append("category", String(settings.category));
    }

    if (settings.difficulty) {
        params.append("difficulty", settings.difficulty);
    }

    return `${TRIVIA_BASE_URL}/api.php?${params.toString()}`;
}

export async function fetchQuestions(settings: GameSettings): Promise<Question[]> {
    const response = await fetch(buildQuestionsUrl(settings));

    if (!response.ok) {
        throw new Error("Failed to fetch trivia questions.");
    }

    const data: TriviaApiResponse = await response.json();

    if (data.response_code !== 0) {
        throw new Error("No trivia questions were returned for these settings.");
    }

    return data.results.map(transformTriviaQuestion);
}