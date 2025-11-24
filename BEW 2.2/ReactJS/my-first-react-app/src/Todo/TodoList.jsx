import { useState } from "react"
import Todos from "./TodosItem.jsx"
import Form from "./AddTodoForm.jsx"
const TodoList = () => {

const [todos, setTodos] = useState([
    {name: "Task 1", check: true},
    {name: "Task 2", check: false},
    {name: "Task 3", check: false},
])

        // Step 5
    function addTodo(data){
        // Old Way
        // todos.push({name: "Task 4", check: false})

        setTodos([...todos, {name: data}])
    }

    return(
        <>
            <div
            className="card rounded shadow-sm"
            style={{ maxWidth: "500px", margin: "60px auto" }}
            >
            <div className="card-body">
                <h3 className="card-title mb-3">My Todo List</h3>
                <ul className="list-group">
                    {
                        todos.map((titles ,index)=>(
                            <Todos key={index} {...titles}/>
                        ))
                    }
                </ul>

                <div className="mt-4">
                                       {/* Step 4 */}
                    <Form addButtonClick={addTodo}/>
                </div>
            </div>
            </div>
        </>
    )
}

export default TodoList