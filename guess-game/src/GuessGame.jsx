import { useState } from 'react';
import GuessForm from './GuessForm';
import Message from './Message';

function GuessGame() {
    const [secretNumber] = useState(Math.floor(Math.random() * 100) + 1);
    const [guessInput, setGuessInput] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [message, setMessage] = useState('');
    const [isWon, setIsWon] = useState(false);

    const handleGuess = (e) => {
        e.preventDefault();

        const num = Number(guessInput);
        if (!guessInput.trim() || isNaN(num) || !Number.isInteger(num) || num < 1 || num > 100) {
            setMessage('Įveskite sveikąjį skaičių nuo 1 iki 100!');
            return;
        }

        setAttempts(attempts + 1);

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
            <h2>C dalis: Skaičių spėjimo žaidimas</h2>
            <p>Bandymų skaičius: <b>{attempts}</b></p>

            <GuessForm
                value={guessInput}
                onChange={setGuessInput}
                onSubmit={handleGuess}
                disabled={isWon}
            />

            <Message message={message} isWin={isWon} />

            {isWon && (
                <p className="restart">Norėdami žaisti iš naujo, perkraukite puslapį.</p>
            )}
        </div>
    );
}

export default GuessGame;
