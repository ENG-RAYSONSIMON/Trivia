import { motion } from "framer-motion";

interface AnswerListProps {
    answers: string[];
    selectedAnswer: string | null;
    correctAnswer: string;
    isRoundLocked: boolean;
    isCorrect: boolean;
    hasAnswered: boolean;
    isTimeUp: boolean;
    onAnswerClick: (answer: string) => void;
}

function AnswerList({
    answers,
    selectedAnswer,
    correctAnswer,
    isRoundLocked,
    isCorrect,
    hasAnswered,
    isTimeUp,
    onAnswerClick,
}: AnswerListProps) {
    const getAnswerButtonClasses = (answer: string) => {
        const isSelected = selectedAnswer === answer;
        const isCorrectAnswer = answer === correctAnswer;

        if (isRoundLocked) {
            if (isCorrectAnswer) {
                return "border-emerald-400/40 bg-emerald-400/15 text-emerald-100";
            }

            if (isSelected && !isCorrect) {
                return "border-red-400/40 bg-red-400/15 text-red-100";
            }

            return "border-white/10 bg-white/5 text-slate-400";
        }

        return "border-white/10 bg-slate-900/40 text-white hover:border-cyan-400/30 hover:bg-cyan-400/10";
    };

    return (
        <>
            <div className="space-y-3">
                {answers.map((answer, index) => (
                    <motion.button
                        key={answer}
                        type="button"
                        onClick={() => onAnswerClick(answer)}
                        disabled={isRoundLocked}
                        whileHover={!isRoundLocked ? { scale: 1.01, y: -1 } : undefined}
                        whileTap={!isRoundLocked ? { scale: 0.98 } : undefined}
                        className={`w-full rounded-2xl border px-4 py-4 text-left font-medium transition ${getAnswerButtonClasses(
                            answer
                        )} disabled:cursor-not-allowed`}
                    >
                        <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-slate-200">
                                {String.fromCharCode(65 + index)}
                            </span>
                            <span>{answer}</span>
                        </div>
                    </motion.button>
                ))}
            </div>

            <div className="mt-4 min-h-[28px]">
                {hasAnswered && (
                    <p
                        className={`text-sm font-medium ${isCorrect ? "text-emerald-300" : "text-red-300"
                            }`}
                    >
                        {isCorrect
                            ? "Nice! You selected the correct answer."
                            : "That answer was incorrect."}
                    </p>
                )}

                {isTimeUp && (
                    <p className="text-sm font-medium text-red-300">
                        You ran out of time. The correct answer is highlighted above.
                    </p>
                )}
            </div>
        </>
    );
}

export default AnswerList;