# Backend: Node.js + Express Structure

## 1️⃣ backend/server.js - Express Server Entry Point

```js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./src/config/database');
const errorHandler = require('./src/middleware/errorHandler');
const logger = require('./src/utils/logger');

// Routes
const gameRoutes = require('./src/routes/gameRoutes');
const playerRoutes = require('./src/routes/playerRoutes');
const questionRoutes = require('./src/routes/questionRoutes');
const scoreRoutes = require('./src/routes/scoreRoutes');
const authRoutes = require('./src/routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect Database
connectDB();

// Routes
app.use('/api/game', gameRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/scores', scoreRoutes);
app.use('/api/auth', authRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server running', timestamp: new Date() });
});

// Error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;
```

---

## 2️⃣ backend/src/models/Question.js - Question Schema

```js
const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  options: [{
    text: String,
    isCorrect: Boolean
  }],
  category: {
    type: String,
    default: 'epistemology'
  },
  explanation: String,
  points: {
    type: Number,
    default: 0
  },
  timeLimit: {
    type: Number,
    default: 20
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Question', QuestionSchema);
```

---

## 3️⃣ backend/src/models/GameSession.js - Game Session Schema

```js
const mongoose = require('mongoose');

const GameSessionSchema = new mongoose.Schema({
  gameId: {
    type: String,
    unique: true,
    required: true
  },
  mode: {
    type: String,
    enum: ['solo', 'team'],
    required: true
  },
  players: [{
    playerId: mongoose.Schema.Types.ObjectId,
    name: String,
    position: Number,
    score: Number
  }],
  currentPlayer: Number,
  boardState: [String],
  status: {
    type: String,
    enum: ['active', 'completed', 'abandoned'],
    default: 'active'
  },
  startedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  winner: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model('GameSession', GameSessionSchema);
```

---

## 4️⃣ backend/src/models/Score.js - Score Schema

```js
const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema({
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Player',
    required: true
  },
  gameId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GameSession'
  },
  finalScore: {
    type: Number,
    required: true
  },
  questionsAnswered: Number,
  correctAnswers: Number,
  rank: Number,
  mode: String,
  completedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Score', ScoreSchema);
```

---

## 5️⃣ backend/src/controllers/gameController.js - Game Logic

```js
const GameSession = require('../models/GameSession');
const Question = require('../models/Question');
const Score = require('../models/Score');
const { generateBoard } = require('../services/gameService');
const logger = require('../utils/logger');

// Start game
exports.startGame = async (req, res) => {
  try {
    const { mode, players } = req.body;
    
    const boardSquares = generateBoard();
    const gameSession = new GameSession({
      gameId: `game_${Date.now()}`,
      mode,
      players: players.map((p, i) => ({
        playerId: p.id,
        name: p.name,
        position: 0,
        score: 0
      })),
      boardState: boardSquares
    });

    await gameSession.save();
    
    res.json({
      success: true,
      game: gameSession,
      message: 'Game started successfully'
    });
  } catch (error) {
    logger.error('Error starting game:', error);
    res.status(500).json({ error: error.message });
  }
};

// Move player
exports.movePlayer = async (req, res) => {
  try {
    const { gameId, playerId, steps } = req.body;
    
    const game = await GameSession.findById(gameId);
    const playerIndex = game.players.findIndex(p => p.playerId.toString() === playerId);
    
    const newPosition = Math.min(game.players[playerIndex].position + steps, game.boardState.length - 1);
    game.players[playerIndex].position = newPosition;
    
    const squareType = game.boardState[newPosition];
    
    await game.save();
    
    res.json({
      success: true,
      newPosition,
      squareType,
      game
    });
  } catch (error) {
    logger.error('Error moving player:', error);
    res.status(500).json({ error: error.message });
  }
};

// Submit answer
exports.submitAnswer = async (req, res) => {
  try {
    const { gameId, playerId, questionId, isCorrect, difficulty } = req.body;
    
    const game = await GameSession.findById(gameId);
    const playerIndex = game.players.findIndex(p => p.playerId.toString() === playerId);
    
    const pointsMap = { easy: 1, medium: 3, hard: 5, random: 5 };
    const points = isCorrect ? (pointsMap[difficulty] || 0) : 0;
    
    game.players[playerIndex].score += points;
    await game.save();
    
    res.json({
      success: true,
      points,
      newScore: game.players[playerIndex].score,
      game
    });
  } catch (error) {
    logger.error('Error submitting answer:', error);
    res.status(500).json({ error: error.message });
  }
};

// End game
exports.endGame = async (req, res) => {
  try {
    const { gameId } = req.body;
    
    const game = await GameSession.findById(gameId);
    game.status = 'completed';
    game.completedAt = new Date();
    
    // Sort players by score
    const sorted = game.players.sort((a, b) => b.score - a.score);
    game.winner = sorted[0].playerId;
    
    await game.save();
    
    // Save scores
    for (let i = 0; i < sorted.length; i++) {
      const score = new Score({
        playerId: sorted[i].playerId,
        gameId: game._id,
        finalScore: sorted[i].score,
        rank: i + 1,
        mode: game.mode
      });
      await score.save();
    }
    
    res.json({
      success: true,
      game,
      ranking: sorted
    });
  } catch (error) {
    logger.error('Error ending game:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get game state
exports.getGameState = async (req, res) => {
  try {
    const { gameId } = req.params;
    const game = await GameSession.findById(gameId);
    
    res.json({
      success: true,
      game
    });
  } catch (error) {
    logger.error('Error fetching game state:', error);
    res.status(500).json({ error: error.message });
  }
};
```

---

## 6️⃣ backend/src/controllers/questionController.js - Question Management

```js
const Question = require('../models/Question');
const logger = require('../utils/logger');

// Get all questions
exports.getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find();
    res.json({
      success: true,
      count: questions.length,
      questions
    });
  } catch (error) {
    logger.error('Error fetching questions:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get questions by difficulty
exports.getByDifficulty = async (req, res) => {
  try {
    const { difficulty } = req.query;
    const questions = await Question.find({ difficulty });
    
    res.json({
      success: true,
      count: questions.length,
      difficulty,
      questions
    });
  } catch (error) {
    logger.error('Error fetching questions by difficulty:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get random question
exports.getRandomQuestion = async (req, res) => {
  try {
    const { difficulty } = req.query;
    
    const questions = difficulty
      ? await Question.find({ difficulty })
      : await Question.find();
    
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    res.json({
      success: true,
      question: randomQuestion
    });
  } catch (error) {
    logger.error('Error fetching random question:', error);
    res.status(500).json({ error: error.message });
  }
};

// Create question (admin)
exports.createQuestion = async (req, res) => {
  try {
    const { question, difficulty, options, explanation, timeLimit } = req.body;
    
    const newQuestion = new Question({
      question,
      difficulty,
      options,
      explanation,
      timeLimit
    });
    
    await newQuestion.save();
    
    res.json({
      success: true,
      question: newQuestion
    });
  } catch (error) {
    logger.error('Error creating question:', error);
    res.status(500).json({ error: error.message });
  }
};
```

---

## 7️⃣ backend/src/controllers/scoreController.js - Score Management

```js
const Score = require('../models/Score');
const Player = require('../models/Player');
const logger = require('../utils/logger');

// Get leaderboard
exports.getLeaderboard = async (req, res) => {
  try {
    const scores = await Score.find()
      .populate('playerId', 'name')
      .sort({ finalScore: -1 })
      .limit(100);
    
    res.json({
      success: true,
      count: scores.length,
      scores
    });
  } catch (error) {
    logger.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: error.message });
  }
};

// Save score
exports.saveScore = async (req, res) => {
  try {
    const { playerId, gameId, finalScore, rank, mode } = req.body;
    
    const score = new Score({
      playerId,
      gameId,
      finalScore,
      rank,
      mode
    });
    
    await score.save();
    
    res.json({
      success: true,
      score
    });
  } catch (error) {
    logger.error('Error saving score:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get player scores
exports.getPlayerScores = async (req, res) => {
  try {
    const { playerId } = req.params;
    const scores = await Score.find({ playerId })
      .sort({ completedAt: -1 })
      .limit(50);
    
    const stats = {
      totalGames: scores.length,
      totalPoints: scores.reduce((sum, s) => sum + s.finalScore, 0),
      averageScore: Math.round(scores.reduce((sum, s) => sum + s.finalScore, 0) / scores.length || 0),
      bestScore: Math.max(...scores.map(s => s.finalScore), 0)
    };
    
    res.json({
      success: true,
      playerId,
      scores,
      stats
    });
  } catch (error) {
    logger.error('Error fetching player scores:', error);
    res.status(500).json({ error: error.message });
  }
};
```

---

## 8️⃣ backend/src/routes/gameRoutes.js - Game Routes

```js
const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const { auth } = require('../middleware/auth');

router.post('/start', gameController.startGame);
router.post('/move', gameController.movePlayer);
router.post('/answer', gameController.submitAnswer);
router.post('/end', gameController.endGame);
router.get('/:gameId', gameController.getGameState);

module.exports = router;
```

---

## 9️⃣ backend/src/routes/questionRoutes.js - Question Routes

```js
const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

router.get('/', questionController.getAllQuestions);
router.get('/difficulty', questionController.getByDifficulty);
router.get('/random', questionController.getRandomQuestion);
router.post('/', questionController.createQuestion);

module.exports = router;
```

---

## 🔟 backend/src/services/gameService.js - Game Business Logic

```js
const { SQUARE_TYPES } = require('../config/gameConfig');
const logger = require('../utils/logger');

// Generate board with 73 squares
function generateBoard() {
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

// Calculate points
function calculatePoints(difficulty, isCorrect, bet = 0) {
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

// Check milestone message
function checkMilestone(score) {
  const thresholds = {
    10: "Bravo ! Tu as franchi le premier cap.",
    20: "Super travail ! Tu montres déjà une belle capacité.",
    35: "Tu gagnes en profondeur de réflexion.",
    50: "Tu es arrivé à mi-chemin.",
    70: "Ton esprit critique s'aiguise !",
    90: "Tu excelles dans ta manière de comprendre.",
    100: "Tu as atteint le score ultime !"
  };
  
  return thresholds[score] || null;
}

module.exports = {
  generateBoard,
  calculatePoints,
  checkMilestone
};
```

---

## 1️⃣1️⃣ backend/src/config/database.js - Database Connection

```js
const mongoose = require('mongoose');
const logger = require('../utils/logger');

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    logger.info(`✅ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    logger.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
}

module.exports = { connectDB };
```

---

## 1️⃣2️⃣ backend/src/middleware/errorHandler.js - Error Handling

```js
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  logger.error(err);
  
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
    timestamp: new Date()
  });
};

module.exports = errorHandler;
```

---

## 1️⃣3️⃣ backend/package.json - Dependencies

```json
{
  "name": "epistemia-backend",
  "version": "1.0.0",
  "description": "Backend for Epistemia Game",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "axios": "^1.4.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.20",
    "jest": "^29.5.0"
  }
}
```

