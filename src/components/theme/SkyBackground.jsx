import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Cloud } from "lucide-react";

export default function SkyBackground({ isNight }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence mode="wait">
        {!isNight ? (
          <motion.div
            key="day-sky"
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 500, opacity: 0 }}
            transition={{ duration: 2, type: "spring", damping: 15 }}
            className="absolute right-10 top-10 md:right-20 md:top-20"
          >
            <div className="relative">
              <Sun size={100} className="text-yellow-400 fill-yellow-300 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" />
              
              <motion.div 
                animate={{ x: [-20, 40, -20] }} 
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-16 top-10 opacity-50"
              >
                <Cloud size={60} className="text-white fill-white" />
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="night-sky"
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 500, opacity: 0 }}
            transition={{ duration: 2, type: "spring", damping: 15 }}
            className="absolute right-10 top-10 md:right-20 md:top-20"
          >
            <div className="relative">
              <Moon size={80} className="text-slate-200 fill-slate-100 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
              
              <div className="absolute top-0 -left-24 space-y-8">
                 {[...Array(3)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }} 
                      transition={{ repeat: Infinity, duration: 2 + i, ease: "easeInOut" }} 
                      className="w-1 h-1 bg-white rounded-full shadow-[0_0_5px_white] ml-4" 
                    />
                 ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}