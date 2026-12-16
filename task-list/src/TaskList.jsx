import { useState } from 'react';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

function TaskList() {
    // The list starts empty; each task has id, text and completed
    const [tasks, setTasks] = useState([]);

    // Adds a new task to the end of the list
    const handleAddTask = (text) => {
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        };
        setTasks([...tasks, newTask]);
    };

    // Marks only the selected task as completed
    const handleToggleComplete = (id) => {
        setTasks(tasks.map((task) =>
            task.id === id ? { ...task, completed: true } : task
        ));
    };

    // Removes only the selected task
    const handleDelete = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    return (
        <div className="task-list">
            <h2 className="task-list__title">A dalis: Užduočių sąrašas</h2>
            <TaskForm onAdd={handleAddTask} />
            {tasks.length === 0 ? (
                <p className="task-list__empty">Užduočių dar nėra.</p>
            ) : (
                <ul className="task-list__items">
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggleComplete={handleToggleComplete}
                            onDelete={handleDelete}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TaskList;
