function TaskItem({ task, onToggleComplete, onDelete }) {
    return (
        <li className={task.completed ? 'task done' : 'task'}>
            <span>
                {task.text} {task.completed && <b>(Atlikta)</b>}
            </span>
            <div>
                <button
                    onClick={() => onToggleComplete(task.id)}
                    disabled={task.completed}
                >
                    Pažymėti kaip atliktą
                </button>
                <button
                    className="del-btn"
                    onClick={() => onDelete(task.id)}
                >
                    Ištrinti
                </button>
            </div>
        </li>
    );
}

export default TaskItem;
