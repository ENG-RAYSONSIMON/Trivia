interface QuestionHeaderProps {
    currentQuestionNumber: number;
    totalQuestions: number;
    category: string;
    difficulty: string;
}

function QuestionHeader({
    currentQuestionNumber,
    totalQuestions,
    category,
    difficulty,
}: QuestionHeaderProps) {
    return (
        <div className="mb-6 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <p className="text-sm font-medium text-slate-300">
                    Question {currentQuestionNumber} of {totalQuestions}
                </p>
                <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                    Trivia Challenge
                </h1>
            </div>

            <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
                    {category}
                </span>
                <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-sm font-medium capitalize text-amber-200">
                    {difficulty}
                </span>
            </div>
        </div>
    );
}

export default QuestionHeader;