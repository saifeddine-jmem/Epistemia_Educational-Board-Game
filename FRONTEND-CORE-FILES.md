# Frontend: Core Files & Implementation

## 1️⃣ App.jsx - Main App Component

```jsx
import React, { createContext, useReducer, useEffect } from 'react';
import './App.css';
import GameContext from './context/GameContext';
import Layout from './components/Layout';

function App() {
  return (
    <GameContext>
      <Layout />
    </GameContext>
  );
}

export default App;
```

---

## 2️⃣ context/GameContext.jsx - Global State Management

```jsx
import React, { createContext, useReducer } from 'react';

export const GameContextAPI = createContext();

const initialState = {
  currentScreen: 'home', // home, mode, game, podium
  mode: null, // 'solo' or 'team'
  players: [],
  currentPlayerIndex: 0,
  boardSquares: [],
  playerPositions: {},
  gameActive: false,
  currentScore: 0,
  topScores: []
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'SWITCH_SCREEN':
      return { ...state, currentScreen: action.payload };
    
    case 'SET_MODE':
      return { ...state, mode: action.payload };
    
    case 'INITIALIZE_GAME':
      return {
        ...state,
        players: action.payload.players,
        boardSquares: action.payload.boardSquares,
        playerPositions: action.payload.playerPositions,
        gameActive: true,
        currentPlayerIndex: 0
      };
    
    case 'UPDATE_SCORE':
      const updatedPlayers = [...state.players];
      updatedPlayers[action.payload.playerIndex].score += action.payload.points;
      return { ...state, players: updatedPlayers };
    
    case 'MOVE_PLAYER':
      return {
        ...state,
        playerPositions: {
          ...state.playerPositions,
          [action.payload.playerIndex]: action.payload.newPosition
        }
      };
    
    case 'NEXT_PLAYER':
      return {
        ...state,
        currentPlayerIndex: (state.currentPlayerIndex + 1) % state.players.length
      };
    
    case 'END_GAME':
      return {
        ...state,
        gameActive: false,
        topScores: action.payload,
        currentScreen: 'podium'
      };
    
    case 'RESET_GAME':
      return initialState;
    
    default:
      return state;
  }
}

export default function GameContext({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  
  return (
    <GameContextAPI.Provider value={{ state, dispatch }}>
      {children}
    </GameContextAPI.Provider>
  );
}
```

---

## 3️⃣ hooks/useGameLogic.js - Main Game Logic Hook

```js
import { useState, useCallback, useContext } from 'react';
import { GameContextAPI } from '../context/GameContext';
import { generateBoard, getRandomQuestion } from '../utils/gameEngine';
import { MOTIVATIONAL_MESSAGES, RANK_TITLES } from '../utils/constants';

export function useGameLogic() {
  const { state, dispatch } = useContext(GameContextAPI);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showCard, setShowCard] = useState(false);

  // Start game
  const startGame = useCallback((mode) => {
    const players = mode === 'solo'
      ? [{ name: 'Vous', score: 0 }]
      : [
          { name: 'Joueur 1', score: 0 },
          { name: 'Joueur 2', score: 0 },
          { name: 'Joueur 3', score: 0 },
          { name: 'Joueur 4', score: 0 }
        ];
    
    const boardSquares = generateBoard();
    const playerPositions = players.reduce((acc, _, i) => {
      acc[i] = 0;
      return acc;
    }, {});

    dispatch({
      type: 'INITIALIZE_GAME',
      payload: { players, boardSquares, playerPositions }
    });

    dispatch({ type: 'SET_MODE', payload: mode });
    dispatch({ type: 'SWITCH_SCREEN', payload: 'game' });
  }, [dispatch]);

  // Move player
  const movePlayer = useCallback((steps) => {
    const playerIdx = state.currentPlayerIndex;
    let newPos = state.playerPositions[playerIdx] + steps;

    if (newPos >= state.boardSquares.length - 1) {
      endGame();
      return;
    }

    dispatch({
      type: 'MOVE_PLAYER',
      payload: { playerIndex: playerIdx, newPosition: newPos }
    });

    handleSquare(state.boardSquares[newPos], playerIdx);
  }, [state, dispatch]);

  // Handle square interaction
  const handleSquare = useCallback((squareType, playerIdx) => {
    if (squareType === 'start' || squareType === 'end') return;

    if (squareType === 'trap') {
      movePlayer(-3);
      return;
    }

    if (squareType === 'risk') {
      showRiskQuestion(playerIdx);
      return;
    }

    getQuestion(squareType, playerIdx);
  }, [movePlayer]);

  // Get question based on difficulty
  const getQuestion = useCallback((difficulty, playerIdx) => {
    const question = getRandomQuestion(difficulty);
    setCurrentQuestion({ ...question, difficulty, playerIndex: playerIdx });
    setShowCard(true);
  }, []);

  // Show risk question modal
  const showRiskQuestion = useCallback((playerIdx) => {
    const bet = prompt('Combien de points pariez-vous? (0-10)', '5');
    const amount = Math.min(10, Math.max(0, parseInt(bet) || 5));
    
    const question = getRandomQuestion('risk');
    setCurrentQuestion({ ...question, difficulty: 'risk', playerIndex: playerIdx, bet: amount });
    setShowCard(true);
  }, []);

  // Submit answer
  const submitAnswer = useCallback((isCorrect) => {
    const { difficulty, playerIndex, bet } = currentQuestion;
    let points = 0;

    const pointsMap = { easy: 1, medium: 3, hard: 5, random: 5 };

    if (isCorrect) {
      if (difficulty === 'risk') {
        points = bet;
      } else {
        points = pointsMap[difficulty] || 0;
      }
    } else {
      if (difficulty === 'risk') {
        points = -bet;
      }
    }

    dispatch({
      type: 'UPDATE_SCORE',
      payload: { playerIndex, points }
    });

    setShowCard(false);
    
    if (state.mode === 'solo') {
      // Next turn for solo
    } else {
      dispatch({ type: 'NEXT_PLAYER' });
    }
  }, [currentQuestion, state, dispatch]);

  // End game
  const endGame = useCallback(() => {
    const topScores = [...state.players]
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    
    dispatch({ type: 'END_GAME', payload: topScores });
  }, [state, dispatch]);

  // Get motivational message
  const getMotivationalMessage = useCallback((score) => {
    const thresholds = [10, 20, 35, 50, 70, 90, 100];
    return thresholds.includes(score) ? MOTIVATIONAL_MESSAGES[score] : null;
  }, []);

  return {
    startGame,
    movePlayer,
    getQuestion,
    showRiskQuestion,
    submitAnswer,
    endGame,
    getMotivationalMessage,
    currentQuestion,
    showCard,
    setShowCard
  };
}
```

---

## 4️⃣ hooks/useTimer.js - Timer Hook

```js
import { useState, useEffect, useCallback } from 'react';

export function useTimer(initialTime, onTimeUp) {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsRunning(false);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onTimeUp]);

  const reset = useCallback((time) => {
    setTimeLeft(time);
    setIsRunning(true);
  }, []);

  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  return { timeLeft, isRunning, reset, stop };
}
```

---

## 5️⃣ hooks/useBoardMovement.js - Board Movement Hook

```js
import { useState, useCallback } from 'react';

export function useBoardMovement() {
  const [currentPosition, setCurrentPosition] = useState(0);
  const [diceValue, setDiceValue] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  const rollDice = useCallback(() => {
    const value = Math.floor(Math.random() * 6) + 1;
    setDiceValue(value);
    return value;
  }, []);

  const moveToPosition = useCallback((steps, boardSize) => {
    setIsMoving(true);
    let newPosition = Math.min(currentPosition + steps, boardSize - 1);
    
    setTimeout(() => {
      setCurrentPosition(newPosition);
      setIsMoving(false);
    }, 600);

    return newPosition;
  }, [currentPosition]);

  return {
    currentPosition,
    diceValue,
    isMoving,
    rollDice,
    moveToPosition,
    setCurrentPosition
  };
}
```

---

## 6️⃣ utils/constants.js - Configuration & Messages

```js
export const COLORS = {
  RED_MAIN: '#A50606',
  RED_ALT: '#B4304A',
  YELLOW: '#FFDC24',
  GREEN_DARK: '#00625D',
  GREEN_MINT: '#A8FFD6',
  GREEN_LIGHT: '#56BF7C',
  BEIGE_LIGHT: '#EEE7C3',
  BEIGE_WHITE: '#F6F6E9',
  BLACK: '#000000',
  DARK_GRAY: '#272727',
  GRAY: '#393939',
  GRAY_LIGHT: '#CBDDD1',
};

export const SQUARE_COLORS = {
  easy: '#56BF7C',
  medium: '#FFDC24',
  hard: '#A50606',
  random: '#FFFFFF',
  trap: '#2563EB',
  risk: '#FF8C00',
  start: '#A8FFD6',
  end: '#FFDC24'
};

export const SQUARE_TYPES = {
  EASY: { type: 'easy', count: 30, points: 1, time: 15 },
  MEDIUM: { type: 'medium', count: 30, points: 3, time: 20 },
  HARD: { type: 'hard', count: 30, points: 5, time: 25 },
  RANDOM: { type: 'random', count: 5, points: 5, time: 15 },
  TRAP: { type: 'trap', count: 5, effect: 'reculer 3' },
  RISK: { type: 'risk', count: 5, effect: 'parier' }
};

export const MOTIVATIONAL_MESSAGES = {
  10: "Bravo ! Tu as franchi le premier cap. Continue, la connaissance se construit pas à pas.",
  20: "Super travail ! Tu montres déjà une belle capacité à questionner et analyser. Poursuis ton aventure intellectuelle !",
  35: "Tu gagnes en profondeur de réflexion. C'est comme ça qu'on devient un véritable architecte de la pensée !",
  50: "Tu es arrivé à mi-chemin. Ton sens de l'analyse est impressionnant ! Continue à confronter les idées.",
  70: "Ton esprit critique s'aiguise ! Tu n'es plus un simple joueur, tu es un mini-épistémologue en devenir.",
  90: "Tu excelles dans ta manière de comprendre et de relier les idées. Un dernier effort te sépare de l'excellence.",
  100: "Tu as atteint le score ultime ! Tu démontres que la réflexion, la curiosité et la rigueur sont les meilleures cartes du jeu de la connaissance."
};

export const RANK_TITLES = {
  1: 'MAÎTRE DE L\'ÉPISTÉMOLOGIE',
  2: 'EXPLORATEUR DU SAVOIR',
  3: 'CURIEUX CRITIQUE'
};

export const FONTS = {
  TITLE: "'Kooperativ', serif",
  SUBTITLE: "'Roca One', serif",
  BODY: "'Caudex', serif"
};

export const TIMER_LIMITS = {
  easy: 15,
  medium: 20,
  hard: 25,
  random: 15,
  risk: 20
};
```

---

## 7️⃣ utils/gameEngine.js - Core Game Logic

```js
import { SQUARE_TYPES } from './constants';

export function generateBoard() {
  const squares = [];
  
  // Add start
  squares.push('start');
  
  // Create square distribution
  const squareTypes = [];
  Object.values(SQUARE_TYPES).forEach(sq => {
    for (let i = 0; i < sq.count; i++) {
      squareTypes.push(sq.type);
    }
  });
  
  // Shuffle
  squareTypes.sort(() => Math.random() - 0.5);
  
  // Add shuffled squares
  squares.push(...squareTypes);
  
  // Add end
  squares.push('end');
  
  return squares;
}

export function getSquareInfo(squareType) {
  return SQUARE_TYPES[squareType.toUpperCase()] || null;
}

export function calculatePoints(difficulty, isCorrect, bet = 0) {
  if (!isCorrect && difficulty === 'risk') return -bet;
  if (isCorrect && difficulty === 'risk') return bet;
  
  const pointsMap = {
    easy: 1,
    medium: 3,
    hard: 5,
    random: 5
  };
  
  return isCorrect ? (pointsMap[difficulty] || 0) : 0;
}

export function getMilestoneMessage(score, messages) {
  return messages[score] || null;
}
```

---

## 8️⃣ services/api.js - API Client

```js
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const gameAPI = {
  startGame: (mode) => api.post('/game/start', { mode }),
  movePlayer: (gameId, playerId, steps) => api.post('/game/move', { gameId, playerId, steps }),
  submitAnswer: (gameId, playerId, questionId, isCorrect) => 
    api.post('/game/answer', { gameId, playerId, questionId, isCorrect }),
  endGame: (gameId) => api.post('/game/end', { gameId })
};

export const playerAPI = {
  getPlayers: () => api.get('/players'),
  createPlayer: (playerData) => api.post('/players', playerData),
  updatePlayer: (id, playerData) => api.put(`/players/${id}`, playerData)
};

export const questionAPI = {
  getQuestions: (difficulty) => api.get(`/questions`, { params: { difficulty } }),
  getRandomQuestion: (difficulty) => api.get(`/questions/random`, { params: { difficulty } })
};

export const scoreAPI = {
  getLeaderboard: () => api.get('/scores'),
  saveScore: (scoreData) => api.post('/scores', scoreData),
  getPlayerScores: (playerId) => api.get(`/scores/${playerId}`)
};

export default api;
```

