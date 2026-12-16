import { useState } from 'react';

function TaskForm({ onAdd }) {
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    // Runs on button click or Enter (both submit the form)
    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) {
            setError('Užduoties tekstas negali būti tuščias!');
            return;
        }
        setError('');
        onAdd(trimmed);
        setText('');
    };

    return (
        <div className="task-form">
            <form className="task-form__row" onSubmit={handleSubmit}>
                <input
                    className="task-form__input"
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Įveskite naują užduotį..."
                />
                <button className="task-form__button" type="submit">
                    Pridėti užduotį
                </button>
            </form>
            {error && <p className="task-form__error">{error}</p>}
        </div>
    );
}

export default TaskForm;
