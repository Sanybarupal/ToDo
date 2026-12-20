
function TodoItem({ task, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${task.completed ? "completed" : ""}`}>

      <div className="todo-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span>{task.title}</span>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        title="Delete Task"
      >
        Delete
      </button>

    </div>
  );
}

export default TodoItem;
