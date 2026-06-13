import { configureStore } from "@reduxjs/toolkit";
import TodoSlice from "./slice";
// Because Todo Reducer is exporting default as reducer so we can give any name
// single source of truth 
const store = configureStore({
    reducer: TodoSlice
})


export default store;
