function GuessForm({ value, onChange, onSubmit, disabled }) {
    return (
        <form className="form" onSubmit={onSubmit}>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                placeholder="Įveskite skaičių (1-100)"
            />
            <button type="submit" disabled={disabled}>
                Spėti
            </button>
        </form>
    );
}

export default GuessForm;
