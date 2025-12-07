import React, { useContext, useState } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import { useGameLogic } from '../../hooks/useGameLogic';
import Button from './Button';
import '../../styles/ui.css';
import { playSound } from '../../services/sound';

export default function DiceRoller() {
  const { state } = useContext(GameContextAPI);
  const { rollDice, movePlayer } = useGameLogic();
  const [isRolling, setIsRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(0);

  // Check if it's the current player's turn (for multiplayer)
  const isCurrentPlayerTurn = state.mode === 'solo' || state.currentPlayerIndex === 0; // Adjust logic if needed
  const isAwaitingAnswer = state.awaitingAnswer;

  const handleRollDice = async () => {
    if (isAwaitingAnswer) return; // Don't allow roll while answering

    setIsRolling(true);
    const value = rollDice();
    setDiceValue(value);

    // play dice roll sound
    playSound('lancement-de-de.mp3');

    setTimeout(() => {
      movePlayer(value);
      // play movement sound after calling move (some moves may also trigger separate movement sound)
      playSound('mouvement-du-pion.mp3');
      setIsRolling(false);
      setDiceValue(0);
    }, 1000);
  };

  return (
    <div className="dice-roller">
      <h3>🎲 Dé</h3>
      <div className="dice-display">
        {isRolling ? (
          <div className="dice-rolling">🎲</div>
        ) : (
          <div className={`dice-value ${diceValue > 0 ? 'show-value' : ''}`}>
            {diceValue > 0 ? (
              <>
                <span className="value-number">{diceValue}</span>
                <span className="value-label">Points</span>
              </>
            ) : (
              '-'
            )}
          </div>
        )}
      </div>
      <Button
        variant="primary"
        onClick={handleRollDice}
        disabled={isRolling || !state.gameActive || isAwaitingAnswer}
      >
        Lancer le dé
      </Button>
    </div>
  );
}
