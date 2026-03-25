import { FaPlay } from "react-icons/fa";
import type { Category } from "../../types/api";
import type { GameSettings } from "../../types/game";

const amountOptions = [5, 10, 15];

interface SettingsPanelProps {
    settings: GameSettings;
    categories: Category[];
    categoriesLoading: boolean;
    categoriesError: string;
    startingGame: boolean;
    onSettingsChange: (settings: Partial<GameSettings>) => void;
    onStartGame: () => void;
}

function SettingsPanel({
    settings,
    categories,
    categoriesLoading,
    categoriesError,
    startingGame,
    onSettingsChange,
    onStartGame,
}: SettingsPanelProps) {
    const inputClasses =
        "w-full rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60";
    const labelClasses = "mb-2 block text-sm font-medium text-slate-200";

    return (
        <div>
            <div className="space-y-4">
                <div>
                    <label htmlFor="category" className={labelClasses}>
                        Category
                    </label>
                    <select
                        id="category"
                        value={settings.category ?? ""}
                        onChange={(event) =>
                            onSettingsChange({
                                category: event.target.value ? Number(event.target.value) : null,
                            })
                        }
                        disabled={categoriesLoading || startingGame}
                        className={inputClasses}
                    >
                        <option value="" className="text-slate-900">
                            {categoriesLoading ? "Loading categories..." : "Any Category"}
                        </option>

                        {categories.map((category) => (
                            <option
                                key={category.id}
                                value={category.id}
                                className="text-slate-900"
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>

                    {categoriesError && (
                        <p className="mt-2 text-sm text-red-300">{categoriesError}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="difficulty" className={labelClasses}>
                        Difficulty
                    </label>
                    <select
                        id="difficulty"
                        value={settings.difficulty}
                        onChange={(event) =>
                            onSettingsChange({
                                difficulty: event.target.value as
                                    | "easy"
                                    | "medium"
                                    | "hard"
                                    | "",
                            })
                        }
                        disabled={startingGame}
                        className={inputClasses}
                    >
                        <option value="" className="text-slate-900">
                            Any Difficulty
                        </option>
                        <option value="easy" className="text-slate-900">
                            Easy
                        </option>
                        <option value="medium" className="text-slate-900">
                            Medium
                        </option>
                        <option value="hard" className="text-slate-900">
                            Hard
                        </option>
                    </select>
                </div>

                <div>
                    <label htmlFor="amount" className={labelClasses}>
                        Number of Questions
                    </label>
                    <select
                        id="amount"
                        value={settings.amount}
                        onChange={(event) =>
                            onSettingsChange({ amount: Number(event.target.value) })
                        }
                        disabled={startingGame}
                        className={inputClasses}
                    >
                        {amountOptions.map((amount) => (
                            <option
                                key={amount}
                                value={amount}
                                className="text-slate-900"
                            >
                                {amount}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <button
                type="button"
                onClick={onStartGame}
                disabled={startingGame}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-emerald-300"
            >
                <FaPlay size={14} />
                {startingGame ? "Starting Game..." : "Start Game"}
            </button>
        </div>
    );
}

export default SettingsPanel;