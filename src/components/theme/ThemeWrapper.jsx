import React, { useState, useEffect } from "react";
import SkyBackground from "./SkyBackground";
export default function ThemeWrapper({ children }) {
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const checkTime = () => {
      const hour = new Date().getHours();
      setIsNight(hour >= 19 || hour < 6);
    };

    checkTime();
    const timer = setInterval(checkTime, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-1000 relative rounded-4xl ${
      isNight ? "bg-[#020617] text-slate-100" : "bg-[#2c8bea] text-slate-900"
    }`}>
      <SkyBackground isNight={isNight} />

      <div className="relative z-10 w-full rounded-4xl">
        {children}
      </div>
    </div>
  );
}