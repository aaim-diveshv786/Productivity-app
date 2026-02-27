import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todoSlice";
import { nanoid } from "@reduxjs/toolkit";
import { Mic, MicOff, Plus, Calendar, Tag } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";

export default function Input() {
    const [todo, setTodo] = useState("");
    const [category, setCategory] = useState("Work");
    const [deadline, setDeadline] = useState("");
    const [hasDeadline, setHasDeadline] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = SpeechRecognition ? new SpeechRecognition() : null;

    if (recognition) {
        recognition.continuous = false;
        recognition.lang = "en-US";
        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setTodo(transcript);
        };
    }

    const startListening = () => {
        if (!recognition) {
            alert("Bhai, browser support nahi karta!");
            return;
        }
        recognition.start();
    };

    const categories = ["Work", "Personal", "Study", "Groceries", "Home"];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!todo.trim()) {
            setError("Kuch toh likho, Boss!");
            return;
        }
        dispatch(addTodo({
            id: nanoid(),
            text: todo,
            category,
            deadline: hasDeadline ? deadline : null,
            completed: false,
        }));
        setTodo("");
        setDeadline("");
        setHasDeadline(false);
    };

    return (
        <div className="w-full max-w-2xl mx-auto mt-6 px-4">
            <div className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 p-6 rounded-[2.5rem] shadow-2xl border border-white/20">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder={isListening ? "Listening closely..." : "What's on your mind?"}
                            value={todo}
                            onChange={(e) => {
                                setTodo(e.target.value);
                                if (error) setError(null);
                            }}

                            className={`w-full p-5 pr-14 text-lg text-amber-50 hover:text-blue-600 rounded-2xl border-2 outline-none transition-all duration-300 bg-white/50 dark:bg-slate-800/50 ${
                                error 
                                ? 'border-red-400 ring-4 ring-red-50' 
                                : isListening ? 'border-blue-500 ring-4 ring-blue-100 animate-pulse' : 'border-slate-100 focus:border-blue-500 focus:bg-white dark:border-slate-700 text-blue-600'
                            }`}
                        />
                        <button
                            type="button"
                            onClick={startListening}
                            className={`absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all ${
                                isListening 
                                ? 'bg-red-500 text-white shadow-lg shadow-red-200' 
                                : 'bg-slate-100 text-slate-500 hover:bg-blue-500 hover:text-white'
                            }`}
                        >
                            {isListening ? <MicOff size={22} /> : <Mic size={22} />}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <select 
                                value={category} 
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full pl-10 p-3.5 border-2 border-slate-100  rounded-2xl bg-white dark:bg-slate-800/50 text-sm font-bold outline-none focus:border-blue-400 appearance-none cursor-pointer text-blue-600"
                            >
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>

                        <button 
                            type="button"
                            onClick={() => setHasDeadline(!hasDeadline)}
                            className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 transition-all font-bold text-sm ${
                                hasDeadline 
                                ? 'border-blue-500 bg-blue-50 text-blue-600' 
                                : 'border-slate-100 dark:border-slate-700 text-slate-500 bg-white/50'
                            }`}
                        >
                            <Calendar size={18} />
                            {hasDeadline ? "Deadline Set" : "Add Deadline"}
                        </button>
                    </div>
                    <AnimatePresence>
                    {hasDeadline && (
                        <motion.div 
                        initial={{ height: 0, opacity: 0, scale: 0.9 }}
                        animate={{ height: "auto", opacity: 1, scale: 1 }}
                        exit={{ height: 0, opacity: 0, scale: 0.9 }}
                        transition={{ 
                            type: "spring", 
                            stiffness: 300,  
                            damping: 20      
                        }}
                        className="overflow-hidden"
                        >
                        <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-2xl border border-blue-100">
                            <div className="animate-in zoom-in-95 duration-300">
                                                <div className="flex flex-col gap-2 p-4 bg-gradient  bg-blue-900 rounded-2xl border border-blue-100 ">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-blue-500">Pick Date & Time</label>
                                                    <input 
                                                        type="datetime-local" 
                                                        value={deadline}
                                                        required={hasDeadline}
                                                        onChange={(e) => setDeadline(e.target.value)}
                                                        className="bg-transparent border-none outline-none text-slate-900 dark:text-white font-semibold"
                                                        
                                                    />
                                                </div>
                                            </div>
                        </div>
                        </motion.div>
                    )}
                    </AnimatePresence>

                    

                    <button
                        type="submit"
                        className="group relative flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl  active:scale-[0.98]"
                    >
                        <Plus size={20} strokeWidth={3} />
                        Add Task
                    </button>

                    {error && (
                        <p className="text-red-500 text-center text-xs font-bold animate-bounce">
                           {error}
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}