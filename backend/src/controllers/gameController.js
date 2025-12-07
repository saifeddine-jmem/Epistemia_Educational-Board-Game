import GameSession from '../models/GameSession.js';
import Score from '../models/Score.js';
import { createGameSession, getRandomQuestion, calculatePoints } from '../services/gameService.js';

export async function startGame(req, res) {
  try {
    const { mode, players } = req.body;
    
    if (!mode || !players || players.length === 0) {
      return res.status(400).json({ error: 'Mode and players required' });
    }
    
    const gameId = `game_${Date.now()}`;
    const gameSession = await createGameSession(gameId, mode, players);
    
    res.json({
      success: true,
      gameId,
      boardState: gameSession.boardState,
      players: gameSession.players
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getQuestion(req, res) {
  try {
    const { difficulty, gameId } = req.query;
    
    if (!difficulty) {
      return res.status(400).json({ error: 'Difficulty required' });
    }
    
    const question = await getRandomQuestion(difficulty, gameId);
    
    if (!question) {
      return res.status(404).json({ error: 'No questions found' });
    }
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function submitAnswer(req, res) {
  try {
    const { gameId, playerId, difficulty, isCorrect, bet } = req.body;
    
    const points = calculatePoints(difficulty, isCorrect, bet);
    
    const gameSession = await GameSession.findOne({ gameId });
    if (!gameSession) {
      return res.status(404).json({ error: 'Game session not found' });
    }
    
    const playerIndex = gameSession.players.findIndex(p => p.playerId === playerId);
    if (playerIndex !== -1) {
      gameSession.players[playerIndex].score += points;
      await gameSession.save();
    }
    
    res.json({
      success: true,
      pointsEarned: points,
      newScore: gameSession.players[playerIndex]?.score
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function endGame(req, res) {
  try {
    const { gameId } = req.body;
    
    const gameSession = await GameSession.findOneAndUpdate(
      { gameId },
      { status: 'completed', completedAt: new Date() },
      { new: true }
    );
    
    if (!gameSession) {
      return res.status(404).json({ error: 'Game session not found' });
    }
    
    // Sort players by score
    const sortedPlayers = [...gameSession.players].sort((a, b) => b.score - a.score);
    
    // Save scores
    const scores = sortedPlayers.map((player, index) => ({
      playerId: player.playerId,
      playerName: player.name,
      gameId,
      finalScore: player.score,
      rank: index + 1,
      mode: gameSession.mode
    }));
    
    await Score.insertMany(scores);
    
    res.json({
      success: true,
      ranking: sortedPlayers,
      scores
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getLeaderboard(req, res) {
  try {
    const leaderboard = await Score.find()
      .sort({ finalScore: -1 })
      .limit(10);
    
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
