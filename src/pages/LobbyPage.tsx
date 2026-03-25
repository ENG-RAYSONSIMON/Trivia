import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaQuestionCircle, FaUser } from "react-icons/fa";
import { MdQuiz } from "react-icons/md";
import { fetchCategories, fetchQuestions } from "../api/trivia";
import PlayerForm from "../components/lobby/PlayerForm";
import SettingsPanel from "../components/lobby/SettingsPanel";
import { useGameStore } from "../store/gameStore";
import type { Category } from "../types/api";
import type { GameSettings } from "../types/game";
import { fadeInUp, staggerContainer } from "../utils/animations";

function LobbyPage() {
    const player = useGameStore((state) => state.player);
    const settings = useGameStore((state) => state.settings);
    const setPlayerName = useGameStore((state) => state.setPlayerName);
    const setSettings = useGameStore((state) => state.setSettings);
    const setPhase = useGameStore((state) => state.setPhase);
    const setQuestions = useGameStore((state) => state.setQuestions);

    const [playerName, setLocalPlayerName] = useState(player?.name ?? "");
    const [formError, setFormError] = useState("");

    const [categories, setCategories] = useState<Category[]>([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [categoriesError, setCategoriesError] = useState("");

    const [startingGame, setStartingGame] = useState(false);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                setCategoriesLoading(true);
                setCategoriesError("");

                const data = await fetchCategories();
                setCategories(data);
            } catch (error) {
                console.error(error);
                setCategoriesError("Could not load trivia categories.");
            } finally {
                setCategoriesLoading(false);
            }
        };

        loadCategories();
    }, []);

    const handleSettingsChange = (newSettings: Partial<GameSettings>) => {
        setSettings(newSettings);
    };

    const handleStartGame = async () => {
        const result = setPlayerName(playerName);

        if (!result.success) {
            setFormError(result.message ?? "Please enter your name.");
            return;
        }

        try {
            setStartingGame(true);
            setFormError("");

            const fetchedQuestions = await fetchQuestions(settings);

            if (fetchedQuestions.length === 0) {
                setFormError("No questions were returned. Try different settings.");
                return;
            }

            setQuestions(fetchedQuestions);
            setPhase("question");
        } catch (error) {
            console.error(error);
            setFormError("Could not start game. Please try different settings.");
        } finally {
            setStartingGame(false);
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-10 text-white">
            <div className="absolute inset-0 opacity-30">
                <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-cyan-500 blur-3xl" />
                <div className="absolute bottom-[-100px] right-[-60px] h-80 w-80 rounded-full bg-blue-600 blur-3xl" />
                <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500 blur-3xl" />
            </div>

            <motion.div
                className="relative mx-auto max-w-6xl"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="mb-10 text-center" variants={fadeInUp}>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100 backdrop-blur-md">
                        <MdQuiz className="text-cyan-300" />
                        Trivia Night Experience
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Trivia Night App <span className="text-cyan-300">🎯</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                        Enter your name, customize the challenge, and test your trivia
                        skills.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                            {playerName.trim() ? playerName.trim() : "No player name yet"}
                        </div>
                        <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                            {settings.amount} questions selected
                        </div>
                    </div>
                </motion.div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <motion.section
                        variants={fadeInUp}
                        className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
                                <FaUser size={20} />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-white">Player</h2>
                                <p className="text-sm text-slate-300">
                                    Set up your single-player trivia session
                                </p>
                            </div>
                        </div>

                        <PlayerForm
                            playerName={playerName}
                            onPlayerNameChange={setLocalPlayerName}
                        />

                        {formError && (
                            <div className="mt-4 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                                {formError}
                            </div>
                        )}

                        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/40 p-4 text-sm text-slate-300">
                            <div className="mb-2 font-semibold text-white">Quick Profile</div>
                            <p>
                                Name:{" "}
                                <span className="font-medium text-cyan-200">
                                    {playerName.trim() || "Not set"}
                                </span>
                            </p>
                            <p>
                                Mode:{" "}
                                <span className="font-medium text-cyan-200">
                                    Single Player
                                </span>
                            </p>
                        </div>
                    </motion.section>

                    <motion.section
                        variants={fadeInUp}
                        className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                                <FaQuestionCircle size={20} />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-white">
                                    Game Settings
                                </h2>
                                <p className="text-sm text-slate-300">
                                    Choose the kind of challenge you want
                                </p>
                            </div>
                        </div>

                        <SettingsPanel
                            settings={settings}
                            categories={categories}
                            categoriesLoading={categoriesLoading}
                            categoriesError={categoriesError}
                            startingGame={startingGame}
                            onSettingsChange={handleSettingsChange}
                            onStartGame={handleStartGame}
                        />

                        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/40 p-4 text-sm text-slate-300">
                            <div className="mb-2 flex items-center gap-2 font-semibold text-white">
                                <FaPlay className="text-cyan-300" />
                                Quick Preview
                            </div>
                            <p>
                                Category:{" "}
                                <span className="font-medium text-cyan-200">
                                    {settings.category ? "Selected" : "Any"}
                                </span>
                            </p>
                            <p>
                                Difficulty:{" "}
                                <span className="font-medium capitalize text-cyan-200">
                                    {settings.difficulty || "Any"}
                                </span>
                            </p>
                            <p>
                                Questions:{" "}
                                <span className="font-medium text-cyan-200">
                                    {settings.amount}
                                </span>
                            </p>
                        </div>
                    </motion.section>
                </div>
            </motion.div>
        </div>
    );
}

export default LobbyPage;