import { createSlice } from "@reduxjs/toolkit";

const savedTodos = JSON.parse(localStorage.getItem("todos")) || []

const todoSlice = createSlice({
    name:"todo",
    initialState:{
        items : savedTodos
    },
    reducers:{
        addTodo(state , action){
            state.items.push(action.payload)
            localStorage.setItem("todos", JSON.stringify(state.items))
        },
        removeTodo(state , action){
            state.items = state.items.filter((todo) => todo.id !== action.payload)
            localStorage.setItem("todos" , JSON.stringify(state.items))
        },
        toggleTodo(state, action) {
            const todo = state.items.find(item => item.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
                localStorage.setItem("todos", JSON.stringify(state.items));
            }
        },

    }

})

export const { addTodo, removeTodo, toggleTodo, updateTodo } = todoSlice.actions;
export const todoReducer = todoSlice.reducer;