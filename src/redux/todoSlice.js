import { createSlice } from "@reduxjs/toolkit";

let savedTodo = JSON.parse(localStorage.getItem("todos"));

let state = {
    Alltodo: savedTodo ? savedTodo : [],
}

const localStoredTodo = (todo)=>{
    localStorage.setItem("todos", JSON.stringify(todo));
}

const todoSlice = createSlice({
    name: "todos",
    initialState: state,
    reducers: {
        addtodo: (state, action)=>{
            state.Alltodo.push(action.payload);
            localStoredTodo(state.Alltodo);
        },
        removetodo: (state, action)=>{
            let id = action.payload;
            state.Alltodo = state.Alltodo.filter((todo)=>todo.id !== id)
            localStoredTodo(state.Alltodo);
        }, 
        updatetodo : (state, action)=>{
            let {id, text} = action.payload;
            let todo = state.Alltodo.find((todo)=>todo.id === id);
            if(todo !== -1){
                todo.text = text;
            }
            localStoredTodo(state.Alltodo);
        }
    }
})

export const {addtodo, removetodo, updatetodo} = todoSlice.actions;
export default todoSlice.reducer;