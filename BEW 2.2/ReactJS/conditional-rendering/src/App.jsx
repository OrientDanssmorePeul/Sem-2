import { useState } from 'react'
import Task from './components/Task.jsx'
import TaskForm from './components/TaskForm.jsx'
import NoTasksFound from './components/NoTaskFound.jsx';
import Button from './components/Button.jsx';

const App = () => {

  const [tasks, setTasks] = useState([
    { id: 1, text: 'First Task', isDone: false },
    { id: 2, text: 'Second Task', isDone: false },
    { id: 3, text: 'Third Task', isDone: true },
    { id: 4, text: 'Fourth Task', isDone: true },
    { id: 5, text: 'Fifth Task', isDone: false },
  ]);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [filter, setFilter] = useState("")


    const toggleTaskStatus = (id) => {
    setTasks(tasks.map((task) => 
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  function filterIt(f){
    setFilter(f)
  }

  function addTask(data){
    setTasks([...tasks, {text: data}])
  }


  let displayedTasks;
  switch(filter) {
    case 'Done':
      displayedTasks = tasks.filter(task => task.isDone);
      break;
    case 'Undone':
      displayedTasks = tasks.filter(task => !task.isDone);
      break;
    default:
      displayedTasks = tasks;
  }

  return (
    <>
      <div className="container ">
        <h1 className="text-center my-3">Task Manager</h1>
        <div className='text-center'>
          <Button filter={filterIt}/>
          <button onClick={() => setIsFormVisible(!isFormVisible)} className="btn btn-secondary mb-3">
            {isFormVisible ? "Hide Form" : "Show Form"}
          </button>
        </div>
        {isFormVisible && <TaskForm addButtonClick={addTask}/>}
        
        {displayedTasks.length > 0 
        ?
        displayedTasks.map(task=>(
          <Task key={task.id} task={task.text} isDone={task.isDone} onToggle={()=>toggleTaskStatus(task.id)}/>
        ))
        :
        <NoTasksFound/>}
      </div>
    </>
  );

}
export default App;

