import { useState } from "react";

const TaskForm = ({addButtonClick}) => {
    const [task, setTask] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        addButtonClick(task)
        console.log(task);
        setTask("");
    };

    const handleInputChange = (e) => {
      setTask(e.target.value);
    };
    return(

        <form onSubmit={handleSubmit} className="mb-3">
            <div className="input-group">
            <input 
                type="text" 
                className="form-control" 
                placeholder="Add a task..." 
                value={task} 
                onChange={handleInputChange}
                required 
            />
            <button className="btn btn-primary" >Add Task</button>
            </div>
        </form>

    )
}

export default TaskForm