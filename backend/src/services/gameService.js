import GameSession from '../models/GameSession.js';
import Question from '../models/Question.js';

export async function generateBoard() {
  const squares = ['start'];
  
  // Add 30 easy squares
  for (let i = 0; i < 30; i++) squares.push('easy');
  
  // Add 30 medium squares
  for (let i = 0; i < 30; i++) squares.push('medium');
  
  // Add 30 hard squares
  for (let i = 0; i < 30; i++) squares.push('hard');
  
  // Add 5 random squares
  for (let i = 0; i < 5; i++) squares.push('random');
  
    // Shuffle the middle squares (keep start and end fixed)
    // Fisher-Yates shuffle on elements from index 1 to length-2
    for (let i = squares.length - 1; i > 1; i--) {
      const j = Math.floor(Math.random() * (i - 1)) + 1;
      [squares[i], squares[j]] = [squares[j], squares[i]];
    }
  
    // Add end square at the end
    squares.push('end');
  
  return squares;
}

export async function createGameSession(gameId, mode, players) {
  const boardState = await generateBoard();
  
  const playerData = players.map((name, index) => ({
    playerId: `player_${index}`,
    name,
    score: 0,
    position: 0
  }));
  
  const gameSession = new GameSession({
    gameId,
    mode,
    players: playerData,
    boardState
  });
  
  await gameSession.save();
  return gameSession;
}

export async function getRandomQuestion(difficulty, gameId = null) {
  try {
    // If square requested 'random', choose a real difficulty randomly
    let chosenDifficulty = difficulty;
    if (difficulty === 'random') {
      const choices = ['easy', 'medium', 'hard'];
      chosenDifficulty = choices[Math.floor(Math.random() * choices.length)];
    }

    let query = { difficulty: chosenDifficulty };
    
    // If gameId provided, exclude already asked questions
    if (gameId) {
      const gameSession = await GameSession.findOne({ gameId }).populate('askedQuestions');
      if (gameSession && gameSession.askedQuestions.length > 0) {
        const askedIds = gameSession.askedQuestions.map(q => q._id);
        query._id = { $nin: askedIds };
      }
    }
    
    const questions = await Question.find(query);
    if (questions.length === 0) return null;
    
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    // Track this question if gameId provided
    if (gameId) {
      await GameSession.updateOne(
        { gameId },
        { $push: { askedQuestions: randomQuestion._id } }
      );
    }
    
    return randomQuestion;
  } catch (error) {
    console.error('Error getting random question:', error);
    // Fallback: just return any random question
    // If difficulty was 'random', pick an actual difficulty for fallback
    const fallbackDifficulty = difficulty === 'random' ? ['easy','medium','hard'][Math.floor(Math.random() * 3)] : difficulty;
    const questions = await Question.find({ difficulty: fallbackDifficulty });
    if (questions.length === 0) return null;
    return questions[Math.floor(Math.random() * questions.length)];
  }
}

export function calculatePoints(difficulty, isCorrect, bet = 0) {
  if (!isCorrect) {
    return 0;
  }
  
  const pointsMap = {
    easy: 1,
    medium: 3,
    hard: 5,
    random: 5
  };
  
  return pointsMap[difficulty] || 0;
}
