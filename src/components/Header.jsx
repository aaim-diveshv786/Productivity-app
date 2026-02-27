import React , {useState , useEffect} from "react";
import { useSelector } from "react-redux";


export default function Header(){
    const todos = useSelector((state) => state.todo.items);
    const [greeting, setGreeting] = useState("");

    const pendingTasks = todos.filter((todo) => !todo.completed).length;
    const completedTasks = todos.filter((todo) => todo.completed).length;
    const totalTasks = todos.length;

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    useEffect(() => {
        const updatingGreeting = ()=>{
            const hour = new Date().getHours()
            if(totalTasks === 0) {
                setGreeting("You have no tasks to do.")
            }else if (hour >= 5 && hour < 12) {
                setGreeting(`Good Morning, Boss!  Today you have ${pendingTasks} tasks to crush.`);
            } else if (hour >= 12 && hour < 17) {
                setGreeting(`Good Afternoon!  ${pendingTasks} tasks remaining. Keep the momentum!`);
            } else if (hour >= 17 && hour < 21) {
                setGreeting(`Almost there! Only ${pendingTasks} tasks left before you call it a day.`);
            } else {
                setGreeting(`Time to rest. You completed ${completionRate}% of your goals today.`);
            }
        }
        updatingGreeting();
        const interval = setInterval(updatingGreeting ,6000)
        return () => clearInterval(interval);
    }, [pendingTasks, completionRate])
    return (
<div className="max-w-sm mx-auto p-6 bg-linear-to-br from-slate-900 to-slate-800 rounded-3xl shadow-2xl text-white overflow-hidden relative">            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-800 rounded-full blur-3xl opacity-20"></div>
            
            <div className="relative z-10">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Daily Summary</p>
                <h1 className="text-xl font-semibold leading-tight mb-4 tracking-tight">
                    {greeting}
                </h1>

                <div className="w-full bg-slate-700 rounded-full h-2.5 relative overflow-hidden">
                <div 
                    className="bg-red-500 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${completionRate}%` }}
                ></div>
                </div>
                
                <div className="flex items-center gap-4 mt-2">
                    <div className="flex flex-col">
                        <span className="text-2xl font-black text-red-400">{pendingTasks}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Pending</span>
                    </div>
                    <div className="h-8  bg-slate-700"></div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-black text-green-400">{completedTasks}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Done</span>
                    </div>
                    <div className="h-8  bg-slate-700"></div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-black text-yellow-400">{completionRate}%</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Score</span>
                    </div>
                </div>
            </div>
        </div>
    );
}