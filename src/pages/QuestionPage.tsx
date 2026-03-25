import { useCallback } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import AnswerList from "../components/question/AnswerList";
import QuestionHeader from "../components/question/QuestionHeader";
import TimerBar from "../components/question/TimerBar";
import { useTimer } from "../hooks/useTimer";
import { useGameStore } from "../store/gameStore";
import { fadeInUp, scaleIn } from "../utils/animations";

const QUESTION_TIME_LIMIT = 15;

function QuestionPage() {
    const questions = useGameStore((state) => state.questions);
    const currentQuestionIndex = useGameStore(
        (state) => state.currentQuestionIndex
    );
    const round = useGameStore((state) => state.round);
    const selectAnswer = useGameStore((state) => state.selectAnswer);
    const markTimeUp = useGameStore((state) => state.markTimeUp);
    const setPhase = useGameStore((state) => state.setPhase);

    const currentQuestion = questions[currentQuestionIndex];

    const handleTimeComplete = useCallback(() => {
        markTimeUp();
    }, [markTimeUp]);

    const { timeLeft, progressPercentage } = useTimer({
        duration: QUESTION_TIME_LIMIT,
        isRunning: !round.hasAnswered && !round.isTimeUp,
        onComplete: handleTimeComplete,
    });

    if (!currentQuestion) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-8 text-red-300 shadow-2xl backdrop-blur-xl">
                    <p>No question found.</p>
                </div>
            </div>
        );
    }

    const isRoundLocked = round.hasAnswered || round.isTimeUp;

    const handleAnswerClick = (answer: string) => {
        if (isRoundLocked) {
            return;
        }

        selectAnswer(answer);
    };

    const handleNext = () => {
        if (!isRoundLocked) {
            return;
        }

        setPhase("result");
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-10 text-white">
            <div className="absolute inset-0 opacity-30">
                <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-cyan-500 blur-3xl" />
                <div className="absolute bottom-[-100px] right-[-60px] h-80 w-80 rounded-full bg-blue-600 blur-3xl" />
                <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-4xl">
                <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8"
                >
                    <QuestionHeader
                        currentQuestionNumber={currentQuestionIndex + 1}
                        totalQuestions={questions.length}
                        category={currentQuestion.category}
                        difficulty={currentQuestion.difficulty}
                    />

                    <TimerBar
                        timeLeft={timeLeft}
                        progressPercentage={progressPercentage}
                        isTimeUp={round.isTimeUp}
                    />

                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="mb-6 rounded-2xl border border-white/10 bg-slate-900/40 p-5"
                    >
                        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-cyan-300">
                            Current Question
                        </p>
                        <h2 className="text-xl font-semibold leading-relaxed text-white md:text-2xl">
                            {currentQuestion.question}
                        </h2>
                    </motion.div>

                    <AnswerList
                        answers={currentQuestion.answers}
                        selectedAnswer={round.selectedAnswer}
                        correctAnswer={currentQuestion.correctAnswer}
                        isRoundLocked={isRoundLocked}
                        isCorrect={round.isCorrect}
                        hasAnswered={round.hasAnswered}
                        isTimeUp={round.isTimeUp}
                        onAnswerClick={handleAnswerClick}
                    />

                    <div className="mt-8 flex justify-end">
                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={!isRoundLocked}
                            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-emerald-300"
                        >
                            Next
                            <FaArrowRight size={14} />
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default QuestionPage;