import { motion } from "framer-motion";
import {
    FaArrowRight,
    FaCheckCircle,
    FaClock,
    FaStar,
    FaTimesCircle,
} from "react-icons/fa";
import { useGameStore } from "../store/gameStore";
import { fadeInUp, staggerContainer } from "../utils/animations";

function ResultPage() {
    const questions = useGameStore((state) => state.questions);
    const currentQuestionIndex = useGameStore(
        (state) => state.currentQuestionIndex
    );
    const round = useGameStore((state) => state.round);
    const player = useGameStore((state) => state.player);
    const goToNextStep = useGameStore((state) => state.goToNextStep);

    const currentQuestion = questions[currentQuestionIndex];

    if (!currentQuestion) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-8 text-red-300 shadow-2xl backdrop-blur-xl">
                    <p>No result data found.</p>
                </div>
            </div>
        );
    }

    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    const statusConfig = round.isTimeUp
        ? {
            title: "Time's up!",
            icon: <FaClock className="text-red-300" size={18} />,
            badgeClasses: "border-red-400/20 bg-red-400/10 text-red-200",
        }
        : round.isCorrect
            ? {
                title: "Correct answer 🎉",
                icon: <FaCheckCircle className="text-emerald-300" size={18} />,
                badgeClasses: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
            }
            : {
                title: "Wrong answer",
                icon: <FaTimesCircle className="text-red-300" size={18} />,
                badgeClasses: "border-red-400/20 bg-red-400/10 text-red-200",
            };

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-10 text-white">
            <div className="absolute inset-0 opacity-30">
                <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-cyan-500 blur-3xl" />
                <div className="absolute bottom-[-100px] right-[-60px] h-80 w-80 rounded-full bg-blue-600 blur-3xl" />
                <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500 blur-3xl" />
            </div>

            <motion.div
                className="relative mx-auto max-w-5xl"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
                    <motion.section
                        variants={fadeInUp}
                        className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8"
                    >
                        <div
                            className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${statusConfig.badgeClasses}`}
                        >
                            {statusConfig.icon}
                            Round Result
                        </div>

                        <h1 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
                            {statusConfig.title}
                        </h1>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                                <p className="text-sm font-medium uppercase tracking-wide text-slate-300">
                                    Your answer
                                </p>
                                <p className="mt-2 text-lg font-semibold text-white">
                                    {round.selectedAnswer ?? "No answer selected"}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">
                                <p className="text-sm font-medium uppercase tracking-wide text-emerald-200">
                                    Correct answer
                                </p>
                                <p className="mt-2 text-lg font-semibold text-white">
                                    {currentQuestion.correctAnswer}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-5">
                                <p className="text-sm font-medium uppercase tracking-wide text-amber-200">
                                    Points earned
                                </p>
                                <p className="mt-2 text-3xl font-bold text-white">
                                    {round.pointsEarned}
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                type="button"
                                onClick={goToNextStep}
                                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                            >
                                {isLastQuestion ? "View Final Score" : "Continue"}
                                <FaArrowRight size={14} />
                            </button>
                        </div>
                    </motion.section>

                    <motion.aside
                        variants={fadeInUp}
                        className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
                                <FaStar size={18} />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-white">
                                    Score Snapshot
                                </h2>
                                <p className="text-sm text-slate-300">Your progress so far</p>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                            <p className="text-sm text-slate-300">Player</p>
                            <p className="mt-1 text-lg font-semibold text-white">
                                {player?.name ?? "Unknown Player"}
                            </p>

                            <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                                <p className="text-sm font-medium text-cyan-200">Total Score</p>
                                <p className="mt-1 text-3xl font-bold text-white">
                                    {player?.score ?? 0}
                                </p>
                            </div>
                        </div>
                    </motion.aside>
                </div>
            </motion.div>
        </div>
    );
}

export default ResultPage;