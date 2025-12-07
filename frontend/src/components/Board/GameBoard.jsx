import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import Square from './Square';
import '../../styles/board.css';

export default function GameBoard() {
  const { state } = useContext(GameContextAPI);

  // Get array of players on each square
  const getPlayersOnSquare = (squareIndex) => {
    const playersOnSquare = [];
    Object.entries(state.playerPositions).forEach(([playerIndex, position]) => {
      if (position === squareIndex) {
        playersOnSquare.push({
          index: parseInt(playerIndex),
          name: state.players[playerIndex]?.name || `P${parseInt(playerIndex) + 1}`
        });
      }
    });
    return playersOnSquare;
  };

  return (
    <div className="game-board">
      {state.boardSquares.map((squareType, index) => (
        <Square
          key={index}
          index={index}
          type={squareType}
          playersOnSquare={getPlayersOnSquare(index)}
        />
      ))}
    </div>
  );
}
