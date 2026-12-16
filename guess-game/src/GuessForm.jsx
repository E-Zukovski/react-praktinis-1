function GuessForm({ value, onChange, onSubmit, disabled }) {
    return (
        <form className="guess-form" onSubmit={onSubmit}>
            <input
                className="guess-form__input"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                placeholder="Įveskite skaičių (1-100)"
            />
            <button className="guess-form__button" type="submit" disabled={disabled}>
                Spėti
            </button>
        </form>
    );
}

export default GuessForm;
