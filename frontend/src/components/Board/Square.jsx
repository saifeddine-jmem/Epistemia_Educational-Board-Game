import React from 'react';
import { SQUARE_COLORS } from '../../utils/constants';

export default function Square({ index, type, playersOnSquare = [] }) {
  const typeClass = type || 'empty';
  const hasPlayers = playersOnSquare.length > 0;
  const bgColor = SQUARE_COLORS[type] || '#CBDDD1';
  const playerColors = ['#8B1538', '#4CAF50', '#2196F3', '#FF9800']; // burgundy, green, blue, orange

  return (
    <div
      className={`square ${typeClass} ${hasPlayers ? 'has-players' : ''}`}
      style={{ backgroundColor: bgColor }}
      title={`Case ${index + 1}: ${type}${hasPlayers ? ` (${playersOnSquare.map(p => p.name).join(', ')})` : ''}`}
    >
      {/* Player circles */}
      <div className="players-container">
        {playersOnSquare.map((player, idx) => (
          <div
            key={idx}
            className="player-circle"
            style={{
              backgroundColor: playerColors[player.index % playerColors.length],
              order: player.index
            }}
            title={player.name}
          >
            {playersOnSquare.length > 1 && <span className="player-number">{player.index + 1}</span>}
          </div>
        ))}
      </div>
      <span className="square-number">{index + 1}</span>
    </div>
  );
}
