# React Components - Implementation Examples

## 1️⃣ components/Layout.jsx - Main Layout Component

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../context/GameContext';
import HomeScreen from './Screens/HomeScreen';
import ModeScreen from './Screens/ModeScreen';
import GameScreen from './Screens/GameScreen';
import PodiumScreen from './Screens/PodiumScreen';

export default function Layout() {
  const { state } = useContext(GameContextAPI);

  return (
    <div className="layout">
      {state.currentScreen === 'home' && <HomeScreen />}
      {state.currentScreen === 'mode' && <ModeScreen />}
      {state.currentScreen === 'game' && <GameScreen />}
      {state.currentScreen === 'podium' && <PodiumScreen />}
    </div>
  );
}
```

---

## 2️⃣ components/Screens/HomeScreen.jsx - Home Screen

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import Button from '../UI/Button';
import '../../../styles/screens.css';

export default function HomeScreen() {
  const { dispatch } = useContext(GameContextAPI);

  const handlePlay = () => {
    dispatch({ type: 'SWITCH_SCREEN', payload: 'mode' });
  };

  const handleRules = () => {
    alert(`RÈGLES D'EPISTEMIA

1. Lancez le dé pour avancer sur le plateau
2. Répondez aux questions selon le type de case
3. Gagnez des points: Facile(1), Moyen(3), Difficile(5)
4. Évitez les faux pas qui vous font reculer
5. Atteignez la fin avec le meilleur score!

Bonne chance!`);
  };

  return (
    <div className="screen home-screen">
      <div className="home-logo">📚</div>
      <h1 className="home-title">EPISTEMIA</h1>
      <p className="home-subtitle">Le Jeu de l'Épistémologie</p>
      
      <div className="home-description">
        <p><strong>Bienvenue dans Epistemia!</strong></p>
        <p>Un jeu pédagogique interactif conçu pour explorer les concepts fondamentaux de l'épistémologie.</p>
        <p>Testez vos connaissances, affrontez des défis intellectuels et devenez le Grand Épistémologue!</p>
      </div>

      <div className="button-group">
        <Button variant="primary" onClick={handlePlay}>
          Jouer
        </Button>
        <Button variant="secondary" onClick={handleRules}>
          Règles
        </Button>
      </div>
    </div>
  );
}
```

---

## 3️⃣ components/Screens/ModeScreen.jsx - Mode Selection

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import { useGameLogic } from '../../hooks/useGameLogic';
import Button from '../UI/Button';

export default function ModeScreen() {
  const { dispatch } = useContext(GameContextAPI);
  const { startGame } = useGameLogic();

  const handleMode = (mode) => {
    startGame(mode);
  };

  return (
    <div className="screen mode-screen">
      <h2 className="mode-title">Choisir un Mode</h2>
      
      <div className="modes-grid">
        <div className="mode-card" onClick={() => handleMode('solo')}>
          <div className="mode-icon">🎮</div>
          <h3>Mode Solo</h3>
          <p>Affrontez le jeu seul. Lancez le dé, avancez et répondez aux questions pour cumuler des points.</p>
        </div>

        <div className="mode-card" onClick={() => handleMode('team')}>
          <div className="mode-icon">👥</div>
          <h3>Mode Équipe</h3>
          <p>Jouez en équipe de 4 joueurs. Chaque joueur joue à tour de rôle pour atteindre la victoire.</p>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <Button 
          variant="tertiary" 
          onClick={() => dispatch({ type: 'SWITCH_SCREEN', payload: 'home' })}
        >
          ← Retour
        </Button>
      </div>
    </div>
  );
}
```

---

## 4️⃣ components/Screens/GameScreen.jsx - Main Game Screen

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import GameBoard from '../Board/GameBoard';
import Sidebar from '../UI/Sidebar';
import CardModal from '../Cards/CardModal';
import DiceRoller from '../UI/DiceRoller';

export default function GameScreen() {
  const { state } = useContext(GameContextAPI);

  return (
    <div className="screen game-screen">
      <div className="board-container">
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--color-red-main)' }}>
          Plateau du Jeu
        </h2>
        
        <GameBoard />
        <DiceRoller />
        
        <div id="motivationalContainer"></div>
      </div>

      <Sidebar />
      <CardModal />
    </div>
  );
}
```

---

## 5️⃣ components/Board/GameBoard.jsx - Game Board Component

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import Square from './Square';
import '../../styles/board.css';

export default function GameBoard() {
  const { state } = useContext(GameContextAPI);

  return (
    <div className="game-board" id="gameBoard">
      {state.boardSquares.map((squareType, index) => (
        <Square 
          key={index}
          index={index}
          type={squareType}
          isCurrentPosition={Object.values(state.playerPositions).includes(index)}
        />
      ))}
    </div>
  );
}
```

---

## 6️⃣ components/Board/Square.jsx - Individual Square Component

```jsx
import React from 'react';

export default function Square({ index, type, isCurrentPosition }) {
  const typeClass = type || 'empty';
  const currentClass = isCurrentPosition ? 'current' : '';

  return (
    <div 
      className={`square ${typeClass} ${currentClass}`}
      title={`Case ${index + 1}: ${type}`}
    >
      {index + 1}
    </div>
  );
}
```

---

## 7️⃣ components/Cards/CardModal.jsx - Card Display Modal

```jsx
import React, { useContext, useState } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import { useTimer } from '../../hooks/useTimer';
import QuestionCard from './QuestionCard';
import ResultCard from './ResultCard';
import '../../styles/cards.css';

export default function CardModal() {
  const { state } = useContext(GameContextAPI);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleTimeUp = () => {
    setIsCorrect(false);
    setShowResult(true);
  };

  const { timeLeft } = useTimer(20, handleTimeUp);

  return (
    <div className="card-modal" id="cardModal">
      <div className="card" id="cardDisplay">
        <div className="timer" id="timer">
          {timeLeft}s
          {timeLeft <= 10 && <span className="warning">⚠️</span>}
        </div>

        {!showResult ? (
          <QuestionCard onAnswer={(correct) => {
            setIsCorrect(correct);
            setShowResult(true);
          }} />
        ) : (
          <ResultCard isCorrect={isCorrect} />
        )}
      </div>
    </div>
  );
}
```

---

## 8️⃣ components/Cards/QuestionCard.jsx - Question Display

```jsx
import React, { useState } from 'react';

export default function QuestionCard({ onAnswer }) {
  const [question] = useState({
    question: 'Qu\'est-ce que l\'épistémologie?',
    options: ['Étude du savoir', 'Étude des émotions', 'Étude des mathématiques'],
    correct: 0
  });

  return (
    <>
      <div className="card-title">Niveau: FACILE</div>
      <div className="card-icon">❓</div>
      <div className="card-content">{question.question}</div>
      
      <div className="options">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            className="option-btn"
            onClick={() => onAnswer(idx === question.correct)}
          >
            {String.fromCharCode(65 + idx)}: {option}
          </button>
        ))}
      </div>
    </>
  );
}
```

---

## 9️⃣ components/Cards/ResultCard.jsx - Result Display

```jsx
import React from 'react';

export default function ResultCard({ isCorrect }) {
  return (
    <>
      <div className={`card-icon ${isCorrect ? 'correct' : 'incorrect'}`}>
        {isCorrect ? '✓' : '✗'}
      </div>
      <div className="card-content">
        {isCorrect ? 'RÉPONSE CORRECTE!' : 'RÉPONSE INCORRECTE'}
      </div>
      <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#666' }}>
        {isCorrect ? '+3 points' : '0 points'}
      </p>
    </>
  );
}
```

---

## 🔟 components/UI/DiceRoller.jsx - Dice Component

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import { useBoardMovement } from '../../hooks/useBoardMovement';
import Button from './Button';

export default function DiceRoller() {
  const { state, dispatch } = useContext(GameContextAPI);
  const { diceValue, rollDice, moveToPosition } = useBoardMovement();

  const handleRoll = () => {
    const value = rollDice();
    moveToPosition(value, state.boardSquares.length);
  };

  const diceEmojis = ['🎲', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣'];

  return (
    <div className="dice-roller">
      <Button variant="primary" onClick={handleRoll}>
        Lancer le Dé
      </Button>
      <div className="dice" id="diceDisplay">
        {diceEmojis[diceValue] || '🎲'}
      </div>
    </div>
  );
}
```

---

## 1️⃣1️⃣ components/UI/Button.jsx - Reusable Button

```jsx
import React from 'react';

export default function Button({ 
  variant = 'primary', 
  onClick, 
  children, 
  disabled = false 
}) {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;

  return (
    <button 
      className={`${baseClass} ${variantClass}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
```

---

## 1️⃣2️⃣ components/UI/ScoreDisplay.jsx - Score Display

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';

export default function ScoreDisplay() {
  const { state } = useContext(GameContextAPI);
  const currentScore = state.players[state.currentPlayerIndex]?.score || 0;

  return (
    <div className="score-display">
      <div className="score-label">Score</div>
      <div className="score-value" id="currentScore">
        {currentScore}
      </div>
    </div>
  );
}
```

---

## 1️⃣3️⃣ components/UI/PlayersList.jsx - Players List

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';

export default function PlayersList() {
  const { state } = useContext(GameContextAPI);

  return (
    <div className="players-list">
      <h4>Joueurs</h4>
      {state.players.map((player, idx) => (
        <div 
          key={idx}
          className={`player-item ${idx === state.currentPlayerIndex ? 'current' : ''}`}
        >
          <span className="player-name">{player.name}</span>
          <span className="player-score">{player.score}</span>
        </div>
      ))}
    </div>
  );
}
```

---

## 1️⃣4️⃣ components/UI/Sidebar.jsx - Sidebar Container

```jsx
import React from 'react';
import ScoreDisplay from './ScoreDisplay';
import PlayersList from './PlayersList';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <ScoreDisplay />
      <PlayersList />
    </div>
  );
}
```

---

## 1️⃣5️⃣ components/Screens/PodiumScreen.jsx - Final Podium

```jsx
import React, { useContext } from 'react';
import { GameContextAPI } from '../../context/GameContext';
import Button from '../UI/Button';

export default function PodiumScreen() {
  const { state, dispatch } = useContext(GameContextAPI);

  const handleNewGame = () => {
    dispatch({ type: 'RESET_GAME' });
    dispatch({ type: 'SWITCH_SCREEN', payload: 'home' });
  };

  const medals = ['🥇', '🥈', '🥉'];
  const titles = ['MAÎTRE DE L\'ÉPISTÉMOLOGIE', 'EXPLORATEUR DU SAVOIR', 'CURIEUX CRITIQUE'];

  return (
    <div className="screen podium-screen">
      <h2 className="podium-title">🏆 Podium des Gagnants 🏆</h2>
      
      <div className="podium">
        {state.topScores.map((player, idx) => (
          <div key={idx} className={`podium-position ${idx === 0 ? 'first' : idx === 1 ? 'second' : 'third'}`}>
            <div className="medal">{medals[idx]}</div>
            <div className={`podium-rank ${idx === 0 ? 'first' : idx === 1 ? 'second' : 'third'}`}>
              <div className="podium-name">{player.name}</div>
              <div className="podium-score">{player.score}</div>
              <div className="podium-title-rank">PTS</div>
              <div style={{ fontSize: '0.8rem', marginTop: '10px' }}>{titles[idx]}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="podium-controls">
        <Button variant="primary" onClick={handleNewGame}>
          Nouvelle Partie
        </Button>
        <Button variant="secondary" onClick={() => dispatch({ type: 'SWITCH_SCREEN', payload: 'mode' })}>
          Changer Mode
        </Button>
      </div>
    </div>
  );
}
```

