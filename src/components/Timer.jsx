import React, { useState, useEffect } from "react";

export default function Timer({ deadline }) {
    const [timeLeft, setTimeLeft] = useState("");

    useEffect(() => {
        if (!deadline) return;

        const updateTimer = () => {
            const now = Date.now(); 
            const target = new Date(deadline).getTime();
            const difference = target - now;

            if (difference < 0) {
                setTimeLeft("Time's Up! ⏰");
            } else {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor(difference / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((difference % (1000 * 60)) / 1000);
                setTimeLeft(`${days}d ${hours % 24}h ${minutes % 60}m ${seconds % 60}s left`);
            }
        };

        updateTimer();

        const timer = setInterval(updateTimer, 1000);

        return () => clearInterval(timer);
    }, [deadline]);

    if (!deadline) return null;

    return (
        <div className="text-[10px] font-mono bg-red-50 text-red-600 px-2 py-1 rounded-md mt-1 animate-pulse border border-red-100 inline-block">
             {timeLeft}
        </div>
    );
}