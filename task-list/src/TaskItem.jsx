function TaskItem({ task, onToggleComplete, onDelete }) {
    const itemClass = task.completed ? 'task-item task-item--completed' : 'task-item';

    return (
        <li className={itemClass}>
            <span className="task-item__text">
                {task.text}
                {task.completed && <strong className="task-item__badge">Atlikta</strong>}
            </span>
            <div>
                <button
                    className="task-item__button task-item__button--done"
                    onClick={() => onToggleComplete(task.id)}
                    disabled={task.completed}
                >
                    Pažymėti kaip atliktą
                </button>
                <button
                    className="task-item__button task-item__button--delete"
                    onClick={() => onDelete(task.id)}
                >
                    Ištrinti
                </button>
            </div>
        </li>
    );
}

export default TaskItem;
