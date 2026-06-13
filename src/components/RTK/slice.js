import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "@reduxjs/toolkit";

const initialTodo = {
    todos : [{id: 1, text: "Hello Guys"}]
}

const TodoSlice = createSlice({
    name: "TODO",
    initialState : initialTodo,
    reducers: {
        createTodo : (state, action)=>{
            const creatingTodo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(creatingTodo)
        },
        deleteTodo : (state, action)=>{
            state.todos = state.todos.filter((todo)=> 
            todo.id !== action.payload)
        }
    }
})


export const {createTodo, deleteTodo} = TodoSlice.actions;
export default TodoSlice.reducer;