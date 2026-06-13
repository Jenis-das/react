import { useSelector, useDispatch } from 'react-redux'
import { deleteTodo } from './slice'
import CreateTodoRTK from './CreateTodoRTK'

function ViewTodoRTK() {
    const todoData = useSelector(state => state.todos)
    const myDispatcher = useDispatch()
    return (
        <div>
            <h1>Todo</h1>
            <CreateTodoRTK/>
            <h3>Todo List</h3>
            <li>
                {
                    todoData.map((todo) =>{
                        return (
                            <div key={todo.id}>
                                <h4 >{todo.text}</h4>
                                <button onClick={() => myDispatcher(deleteTodo(todo.id))}>Delete</button>
                            </div>
                        )

                    })
                }
            </li>

        </div>
  )
}

export default ViewTodoRTK;