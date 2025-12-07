import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import GameBoard from '../Board/GameBoard';
import CardModal from '../Cards/CardModal';
import DiceRoller from '../UI/DiceRoller';
import ScoreDisplay from '../UI/ScoreDisplay';
import PlayersList from '../UI/PlayersList';
import '../../styles/screens.css';

export default function GameScreen() {
  const { state } = useContext(GameContextAPI);

  return (
    <div className="screen game-screen">
      <div className="game-layout">
        <div className="game-main">
          <GameBoard />
        </div>

        <div className="game-sidebar">
          <ScoreDisplay />
          <PlayersList />
          <DiceRoller />
        </div>
      </div>

  {state.currentQuestion && <CardModal />}
    </div>
  );
}
