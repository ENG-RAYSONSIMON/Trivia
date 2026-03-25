interface TimerBarProps {
    timeLeft: number;
    progressPercentage: number;
    isTimeUp: boolean;
}

function TimerBar({
    timeLeft,
    progressPercentage,
    isTimeUp,
}: TimerBarProps) {
    const isLowTime = timeLeft <= 5;

    return (
        <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
            <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-300">Time Left</p>
                <p
                    className={`text-lg font-bold ${isLowTime ? "text-red-300" : "text-white"
                        }`}
                >
                    {timeLeft}s
                </p>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div
                    className={`h-full rounded-full transition-all duration-1000 ${isLowTime ? "bg-red-400" : "bg-emerald-400"
                        }`}
                    style={{ width: `${Math.max(progressPercentage, 0)}%` }}
                />
            </div>

            {isTimeUp && (
                <p className="mt-3 text-sm font-medium text-red-300">
                    Time is up for this question.
                </p>
            )}
        </div>
    );
}

export default TimerBar;