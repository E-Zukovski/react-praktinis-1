import { useState } from 'react';

function TaskForm({ onAdd }) {
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) {
            setError('Užduoties tekstas negali būti tuščias!');
            return;
        }
        setError('');
        onAdd(text.trim());
        setText('');
    };

    return (
        <div className="form-box">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Įveskite naują užduotį..."
                />
                <button type="submit">Pridėti užduotį</button>
            </form>
            {error && <p className="error">{error}</p>}
        </div>
    );
}

export default TaskForm;
