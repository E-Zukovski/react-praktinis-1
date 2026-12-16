import { useState } from 'react';
import GuessForm from './GuessForm';
import Message from './Message';

function GuessGame() {
    // The secret number is generated once, by the useState initializer function
    const [secretNumber] = useState(() => Math.floor(Math.random() * 100) + 1);
    const [guessInput, setGuessInput] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isWon, setIsWon] = useState(false);

    // Runs on button click or Enter (both submit the form)
    const handleGuess = (e) => {
        e.preventDefault();

        const trimmed = guessInput.trim();

        // Only whole positive digits are accepted: rejects empty, text, decimals, 0x10, 1e1
        const isWholeNumber = /^\d+$/.test(trimmed);
        const num = Number(trimmed);

        if (!isWholeNumber || num < 1 || num > 100) {
            setMessage('Įveskite sveikąjį skaičių nuo 1 iki 100!');
            setIsError(true);
            return;
        }

        // Every valid guess (including the correct one) counts as an attempt
        setAttempts(attempts + 1);
        setIsError(false);

        if (num > secretNumber) {
            setMessage('Bandyk mažesnį');
        } else if (num < secretNumber) {
            setMessage('Bandyk didesnį');
        } else {
            setMessage('Teisingai!');
            setIsWon(true);
        }

        setGuessInput('');
    };

    return (
        <div className="game">
            <h2 className="game__title">C dalis: Skaičių spėjimo žaidimas</h2>

            <p className="game__attempts">
                Bandymų skaičius: <strong>{attempts}</strong>
            </p>

            <GuessForm
                value={guessInput}
                onChange={setGuessInput}
                onSubmit={handleGuess}
                disabled={isWon}
            />

            <Message message={message} isError={isError} isWin={isWon} />

            {isWon && (
                <p className="game__restart">
                    Norėdami žaisti iš naujo, perkraukite puslapį.
                </p>
            )}
        </div>
    );
}

export default GuessGame;
