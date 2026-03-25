import { useEffect, useState } from "react";

interface UseTimerOptions {
    duration: number;
    isRunning: boolean;
    onComplete: () => void;
}

export function useTimer({
    duration,
    isRunning,
    onComplete,
}: UseTimerOptions) {
    const [timeLeft, setTimeLeft] = useState(duration);

    useEffect(() => {
        setTimeLeft(duration);
    }, [duration]);

    useEffect(() => {
        if (!isRunning) {
            return;
        }

        if (timeLeft <= 0) {
            onComplete();
            return;
        }

        const intervalId = window.setInterval(() => {
            setTimeLeft((currentTime) => currentTime - 1);
        }, 1000);

        return () => {
            window.clearInterval(intervalId);
        };
    }, [isRunning, timeLeft, onComplete]);

    const progressPercentage = (timeLeft / duration) * 100;

    return {
        timeLeft,
        progressPercentage,
    };
}