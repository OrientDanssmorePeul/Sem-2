import { useState } from "react"
// Step 3
const TodoForm = ({addButtonClick}) => {

    const [newTodo, setNewTodo] = useState("")

    const handleNewInput = (event) => {
        setNewTodo(event.target.value)
        console.log(event.target.value)
    }

    // Step 2
    const handleAddButtonClick = (e) => {
        e.preventDefault()        
        addButtonClick(newTodo)
        setNewTodo("")
    }


    return(
        <form className="d-flex justify-content-between align-items-center">
            <input
            id="Add"
            type="text"
            className="Add form-control"
            value={newTodo}
            onChange={handleNewInput}
            placeholder="Add new item..."
            required
            />
            {/* Step 1 */}
            <button className="btn btn-primary btn-sm rounded ms-2" onClick={handleAddButtonClick}>
            Add
            </button>
        </form>
    )
}
export default TodoForm