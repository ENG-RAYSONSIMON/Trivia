import { FaUser } from "react-icons/fa";

interface PlayerFormProps {
    playerName: string;
    onPlayerNameChange: (value: string) => void;
}

function PlayerForm({ playerName, onPlayerNameChange }: PlayerFormProps) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
                Your Name
            </label>

            <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <FaUser size={14} />
                </span>

                <input
                    type="text"
                    value={playerName}
                    onChange={(event) => onPlayerNameChange(event.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3 pl-11 pr-4 text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
            </div>
        </div>
    );
}

export default PlayerForm;