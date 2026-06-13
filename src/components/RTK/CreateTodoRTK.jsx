import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createTodo } from "./slice";

function CreateTodoRTK() {
    const [todoData, setTodoData] = useState("")
    const dispatcher = useDispatch()

    function todoHandler(event){
        event.preventDefault();
        dispatcher(createTodo(todoData))
    }

    return (
        <div>
        <form onSubmit={todoHandler}>
            <input type="text" onChange={(e) => setTodoData(e.target.value)} name="" id="" placeholder="enter Todo Values" />
            <button>Submit</button>
        </form>
        </div>
    );
}

export default CreateTodoRTK;
