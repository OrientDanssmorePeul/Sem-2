
function Task({ id, task, isDone, onToggle }) {
  return (
    <div className="d-flex align-items-center my-2">
      <input type="checkbox" className="me-3" checked={isDone} onChange={ (e) => onToggle(id)} readOnly />
      <span className={isDone ? "text-decoration-line-through" : ""}>{task}</span>
    </div>
  );
}

export default Task;