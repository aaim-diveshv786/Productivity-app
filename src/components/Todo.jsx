import React from "react";
import { useSelector , useDispatch } from "react-redux";
import { removeTodo , toggleTodo } from "../redux/todoSlice";
import Timer from "./Timer";

export default function Todo(){
    const todos = useSelector((state) => state.todo.items)
    const dispatch = useDispatch()

    return(
        <div className="max-w-md mx-auto p-4">
            <h2 className="text-xl font-bold text-slate-700 mb-4 border-b pb-2">
                My Tasks ({todos.length})
            </h2>

            <div className="flex flex-col gap-3">
                {todos.length > 0 ? (
                    todos.map((todo) => (
                        <div
                            key={todo.id}
                            className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 shadow-sm border ${
                                todo.completed 
                                    ? 'bg-green-100 border-green-200 opacity-80' 
                                    : 'bg-white border-slate-100 hover:shadow-md'
                            }`}
                        >
                            <span 
                                className={`flex-auto font-medium transition-all ${
                                    todo.completed ? 'line-through text-gray-500 italic' : 'text-slate-800'
                                }`}
                            >
                                {todo.text}
                            </span>
                            <br/>
                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${todo.category|| 'bg-gray-100'}`}>
                                    {todo.category}
                            </span>
                            <div>
                                {!todo.completed && todo.deadline && (
                                    <div className="scale-90 origin-right">
                                        <Timer deadline={todo.deadline} />
                                    </div>
                                )}
                            </div>
                            <div className="flex gap-2 ml-4">
                                <button
                                    onClick={() => dispatch(toggleTodo(todo.id))}
                                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                                        todo.completed 
                                            ? 'bg-green-500 text-white shadow-inner' 
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                                >
                                    {todo.completed ? "Done" : "Complete"}
                                </button>
                                
                                <button
                                    onClick={() => dispatch(removeTodo(todo.id))}
                                    className="bg-red-50 hover:bg-red-500 text-red-500 hover:text-white px-3 py-1 rounded-xl text-xs font-bold transition-all border border-red-100"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-blue-900 italic">No tasks yet. Add something above!</p>
                    </div>
                )}
            </div>
        </div>
    )

}