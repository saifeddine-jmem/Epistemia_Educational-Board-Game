import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import '../../styles/ui.css';

export default function PlayersList() {
  const { state } = useContext(GameContextAPI);

  return (
    <div className="players-list">
      <h3>👥 Joueurs</h3>
      <div className="players-info">
        {state.players.map((player, index) => (
          <div
            key={index}
            className={`player-item ${index === state.currentPlayerIndex ? 'active' : ''}`}
          >
            <span className="player-indicator">P{index + 1}</span>
            <span className="player-details">
              {player.name} - Position: {state.playerPositions[index] || 0}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
