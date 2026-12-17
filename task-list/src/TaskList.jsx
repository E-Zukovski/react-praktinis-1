import { useState } from 'react';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

function TaskList() {
    const [tasks, setTasks] = useState([]);

    const handleAddTask = (text) => {
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        };
        setTasks([...tasks, newTask]);
    };

    const handleToggleComplete = (id) => {
        setTasks(tasks.map((task) =>
            task.id === id ? { ...task, completed: true } : task
        ));
    };

    const handleDelete = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    return (
        <div className="container">
            <h2>A dalis: Užduočių sąrašas</h2>
            <TaskForm onAdd={handleAddTask} />
            {tasks.length === 0 ? (
                <p>Užduočių dar nėra.</p>
            ) : (
                <ul className="list">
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
