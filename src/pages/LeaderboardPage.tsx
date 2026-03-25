import { motion } from "framer-motion";
import { FaRedo, FaStar, FaTrophy } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { useGameStore } from "../store/gameStore";
import { fadeInUp, scaleIn, staggerContainer } from "../utils/animations";

function LeaderboardPage() {
    const player = useGameStore((state) => state.player);
    const questions = useGameStore((state) => state.questions);
    const resetGame = useGameStore((state) => state.resetGame);
    const resetToLobby = useGameStore((state) => state.resetToLobby);

    const totalPossibleScore = questions.length * 10;
    const finalScore = player?.score ?? 0;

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
                <motion.div
                    variants={scaleIn}
                    className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8"
                >
                    <div className="mb-8 text-center">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200">
                            <FaTrophy className="text-amber-300" />
                            Final Results
                        </div>

                        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
                            Final Score 🏆
                        </h1>
                        <p className="mx-auto mt-3 max-w-2xl text-slate-300">
                            Nice run. Here is your final trivia performance.
                        </p>

                        <motion.div
                            variants={fadeInUp}
                            className="mx-auto mt-8 max-w-2xl rounded-3xl border border-amber-400/20 bg-amber-400/10 p-6 shadow-lg"
                        >
                            <div className="mb-3 flex justify-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
                                    <FaTrophy size={28} />
                                </div>
                            </div>

                            <p className="text-sm font-medium uppercase tracking-wide text-amber-200">
                                Player
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                                {player?.name ?? "Unknown Player"}
                            </h2>
                            <p className="mt-2 text-lg font-semibold text-amber-100">
                                {finalScore} / {totalPossibleScore} points
                            </p>
                        </motion.div>
                    </div>

                    <div className="mb-8 rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                                <FaStar size={18} />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-white">
                                    Performance Summary
                                </h2>
                                <p className="text-sm text-slate-300">
                                    Your final single-player session result
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-sm text-slate-300">Player Name</p>
                                <p className="mt-1 text-lg font-semibold text-white">
                                    {player?.name ?? "Unknown Player"}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                                <p className="text-sm text-cyan-200">Final Score</p>
                                <p className="mt-1 text-3xl font-bold text-white">
                                    {finalScore}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-sm text-slate-300">Questions Played</p>
                                <p className="mt-1 text-lg font-semibold text-white">
                                    {questions.length}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                                <p className="text-sm text-emerald-200">Max Possible Score</p>
                                <p className="mt-1 text-lg font-semibold text-white">
                                    {totalPossibleScore}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={resetGame}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                        >
                            <FaRedo size={14} />
                            Play Again
                        </button>

                        <button
                            type="button"
                            onClick={resetToLobby}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/15"
                        >
                            <IoArrowBack size={16} />
                            Back to Lobby
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

export default LeaderboardPage;