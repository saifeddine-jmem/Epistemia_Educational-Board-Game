# 📊 Epistemia Game - Complete Project Summary

## 🎯 Project Overview

**Epistemia** is a digital, interactive, educational board game about epistemology. Players advance on a 73-square board, answer difficulty-varied questions, accumulate points, and compete to become the "Grand Épistémologue."

---

## 🏗️ Architecture at a Glance

```
┌─────────────────────────────────────────────┐
│     Frontend (React 18 + Vite/CRA)          │
│  ├─ Screens (Home, Mode, Game, Podium)     │
│  ├─ Components (Board, Cards, UI)          │
│  ├─ Hooks (GameLogic, Timer, Movement)    │
│  └─ Context API (State Management)         │
└────────────────┬────────────────────────────┘
                 │ Axios HTTP Calls
                 ▼
┌─────────────────────────────────────────────┐
│    Backend (Express.js + Node.js)           │
│  ├─ Routes (/game, /players, /questions)   │
│  ├─ Controllers (Game, Player, Score)      │
│  ├─ Models (Mongoose Schemas)              │
│  └─ Services (GameLogic, Scoring)          │
└────────────────┬────────────────────────────┘
                 │ Database Queries
                 ▼
┌─────────────────────────────────────────────┐
│         MongoDB Database                    │
│  ├─ Questions Collection                   │
│  ├─ Players Collection                     │
│  ├─ GameSessions Collection                │
│  └─ Scores Collection                      │
└─────────────────────────────────────────────┘
```

---

## 🎨 Design System

### Color Palette
```
Primary Red:        #A50606  (Buttons, Accents)
Primary Yellow:     #FFDC24  (Medium Difficulty, Accents)
Primary Green:      #00625D  (Dark backgrounds)
Mint Green:         #A8FFD6  (Interactive Elements)
Light Green:        #56BF7C  (Easy Difficulty)
Beige/White:        #F6F6E9  (Backgrounds)
Orange:             #FF8C00  (Risk Questions)
Blue:               #2563EB  (Trap Questions)
```

### Typography
- **Titles**: Kooperativ
- **Subtitles**: Roca One
- **Body**: Caudex

---

## 📋 Game Board Structure

```
┌─ 73 Squares Total ─┐
│ 1 Start Square     │
│ 30 Easy (Green)    │
│ 30 Medium (Yellow) │
│ 30 Hard (Red)      │
│ 5 Random (White)   │
│ 5 Trap (Blue)      │
│ 5 Risk (Orange)    │
│ 1 End Square       │
└────────────────────┘
```

### Scoring System
| Difficulty | Points | Time | Color |
|------------|--------|------|-------|
| Easy | +1 | 15s | Green |
| Medium | +3 | 20s | Yellow |
| Hard | +5 | 25s | Red |
| Random | +5 | 15s | White |
| Risk | ±Bet | 20s | Orange |
| Trap | -3 pos | - | Blue |

---

## 🎮 Game Flow

```
1. HOME SCREEN
   ├─ Title: "EPISTEMIA"
   ├─ Description
   └─ Buttons: [Play] [Rules]
           ▼
2. MODE SELECTION
   ├─ Card: "Solo Mode" (1 player)
   └─ Card: "Team Mode" (4 players)
           ▼
3. GAME SCREEN
   ├─ Board (9x9 grid, 73 squares)
   ├─ Dice Roller [Roll Dice Button]
   ├─ Card Modal (Questions)
   ├─ Score Display (Sidebar)
   └─ Players List
           ▼
4. CARD ANIMATION (3 stages)
   ├─ Stage 1: Question revealed
   ├─ Stage 2: User selects answer
   └─ Stage 3: Result (Green ✓ or Red ✗)
           ▼
5. SCORE UPDATE
   ├─ Motivational messages (at milestones)
   └─ Points added to total
           ▼
6. PODIUM SCREEN
   ├─ 1st Place 🥇
   ├─ 2nd Place 🥈
   └─ 3rd Place 🥉
```

---

## 📁 Complete File Structure

```
epistemia-game/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Screens/
│   │   │   │   ├── HomeScreen.jsx
│   │   │   │   ├── ModeScreen.jsx
│   │   │   │   ├── GameScreen.jsx
│   │   │   │   └── PodiumScreen.jsx
│   │   │   ├── Board/
│   │   │   │   ├── GameBoard.jsx
│   │   │   │   ├── Square.jsx
│   │   │   │   └── Pion.jsx
│   │   │   ├── Cards/
│   │   │   │   ├── CardModal.jsx
│   │   │   │   ├── QuestionCard.jsx
│   │   │   │   └── ResultCard.jsx
│   │   │   ├── UI/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── DiceRoller.jsx
│   │   │   │   ├── Timer.jsx
│   │   │   │   ├── ScoreDisplay.jsx
│   │   │   │   └── PlayersList.jsx
│   │   │   ├── Podium/
│   │   │   │   ├── PodiumPosition.jsx
│   │   │   │   └── Medal.jsx
│   │   │   └── Layout.jsx
│   │   ├── hooks/
│   │   │   ├── useGameLogic.js
│   │   │   ├── useCardAnimation.js
│   │   │   ├── useTimer.js
│   │   │   ├── useBoardMovement.js
│   │   │   └── useScoring.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── gameEngine.js
│   │   │   ├── boardGenerator.js
│   │   │   ├── questionManager.js
│   │   │   └── scoringSystem.js
│   │   ├── styles/
│   │   │   ├── variables.css
│   │   │   ├── screens.css
│   │   │   ├── board.css
│   │   │   ├── cards.css
│   │   │   ├── ui.css
│   │   │   ├── animations.css
│   │   │   └── responsive.css
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── gameService.js
│   │   ├── context/
│   │   │   └── GameContext.jsx
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── .env
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   ├── models/
│   │   │   ├── Player.js
│   │   │   ├── Question.js
│   │   │   ├── GameSession.js
│   │   │   └── Score.js
│   │   ├── routes/
│   │   │   ├── gameRoutes.js
│   │   │   ├── playerRoutes.js
│   │   │   ├── questionRoutes.js
│   │   │   └── scoreRoutes.js
│   │   ├── controllers/
│   │   │   ├── gameController.js
│   │   │   ├── playerController.js
│   │   │   ├── questionController.js
│   │   │   └── scoreController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── services/
│   │   │   ├── gameService.js
│   │   │   ├── scoringService.js
│   │   │   └── questionService.js
│   │   ├── utils/
│   │   │   └── logger.js
│   │   └── data/
│   │       ├── questions.json
│   │       └── insertQuestions.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── docs/
│   ├── PROJECT-STRUCTURE.md
│   ├── FRONTEND-CORE-FILES.md
│   ├── BACKEND-CORE-FILES.md
│   ├── REACT-COMPONENTS.md
│   └── SETUP-AND-COMMANDS.md
│
├── README.md
└── docker-compose.yml
```

---

## 🚀 Quick Start Commands

### Setup
```bash
# Clone
git clone <repo>
cd epistemia-game

# Frontend
cd frontend
npm install
npm start

# Backend (new terminal)
cd backend
npm install
npm run dev

# Open browser
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

### Database
```bash
# MongoDB
mongod

# Insert sample questions
cd backend
node src/data/insertQuestions.js
```

---

## 🎯 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/game/start` | Start new game |
| POST | `/api/game/move` | Move player on board |
| POST | `/api/game/answer` | Submit question answer |
| POST | `/api/game/end` | End game & save score |
| GET | `/api/questions` | Get all questions |
| GET | `/api/questions/:difficulty` | Get by difficulty |
| GET | `/api/questions/random` | Get random question |
| GET | `/api/scores` | Get leaderboard |
| POST | `/api/scores` | Save final score |
| GET | `/api/scores/:playerId` | Get player scores |

---

## 💾 Data Models

### Question
```json
{
  "_id": "ObjectId",
  "question": "What is epistemology?",
  "difficulty": "easy",
  "options": [
    { "text": "Study of knowledge", "isCorrect": true },
    { "text": "Study of emotions", "isCorrect": false },
    { "text": "Study of math", "isCorrect": false }
  ],
  "timeLimit": 15,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### GameSession
```json
{
  "_id": "ObjectId",
  "gameId": "game_1704067200000",
  "mode": "solo",
  "players": [
    {
      "playerId": "ObjectId",
      "name": "Player 1",
      "position": 45,
      "score": 50
    }
  ],
  "boardState": ["start", "easy", "medium", ...],
  "status": "active",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Score
```json
{
  "_id": "ObjectId",
  "playerId": "ObjectId",
  "gameId": "ObjectId",
  "finalScore": 95,
  "rank": 1,
  "mode": "solo",
  "completedAt": "2024-01-01T00:15:30Z"
}
```

---

## 🧪 Testing Checklist

- [ ] Board renders 73 squares
- [ ] Dice roller produces 1-6
- [ ] Player moves correctly
- [ ] Questions display with 3 options
- [ ] Timer counts down
- [ ] Correct answer gives points
- [ ] Wrong answer gives 0 points
- [ ] Motivational messages appear at milestones
- [ ] Podium shows top 3 players
- [ ] Scores persist in database
- [ ] Solo mode works
- [ ] Team mode works
- [ ] Trap squares move player back
- [ ] Risk squares allow betting

---

## 📊 Milestone Messages

```
10 pts  → "Bravo ! Tu as franchi le premier cap."
20 pts  → "Super travail ! Tu montres déjà une belle capacité."
35 pts  → "Tu gagnes en profondeur de réflexion."
50 pts  → "Tu es arrivé à mi-chemin."
70 pts  → "Ton esprit critique s'aiguise !"
90 pts  → "Tu excelles dans ta manière de comprendre."
100 pts → "Tu as atteint le score ultime !"
```

---

## 🎬 Animation Details

### Card Flip (0.6-0.8s)
```
Stage 1 → Stage 2 (Rotation Y: 90°)
  ↓
Card rotates 180° smoothly
  ↓
Stage 3 (Rotation Y: 0°)
  ↓
New content visible
```

### Dice Roll
```
Roll button click
  ↓
Dice spins (0.6s)
  ↓
Number appears
  ↓
Player moves
```

### Timer Warning
```
Timer > 10s → Normal
Timer ≤ 10s → Pulse animation + warning color
Timer = 0s  → Question marked incorrect
```

---

## 🔧 Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite/CRA, Axios, CSS3 |
| **Backend** | Node.js, Express.js, CORS |
| **Database** | MongoDB, Mongoose |
| **State** | Context API, Hooks |
| **Styling** | CSS Variables, Flexbox, Grid |
| **Authentication** | JWT (future) |
| **Testing** | Jest, React Testing Library |

---

## 📈 Performance Considerations

- Lazy load components
- Optimize re-renders with `memo()` and `useCallback`
- Compress images & audio
- Use CDN for assets
- Database indexing on frequently queried fields
- API response caching

---

## 🔒 Security Considerations

- Validate all user inputs (frontend + backend)
- Use environment variables for secrets
- HTTPS in production
- CORS properly configured
- JWT token expiration
- Rate limiting on API
- SQL injection prevention (Mongoose)
- XSS protection

---

## 📞 Support & Documentation

All documentation files are in `/docs/`:
1. **PROJECT-STRUCTURE.md** - File organization
2. **FRONTEND-CORE-FILES.md** - React implementation
3. **BACKEND-CORE-FILES.md** - Express setup
4. **REACT-COMPONENTS.md** - Component examples
5. **SETUP-AND-COMMANDS.md** - Installation guide

---

## ✅ Deployment Checklist

- [ ] Environment variables set
- [ ] Database connected
- [ ] CORS configured for production URL
- [ ] Frontend built (`npm run build`)
- [ ] Backend environment set to production
- [ ] Secrets stored securely
- [ ] API URLs correct for production
- [ ] Error logging enabled
- [ ] Monitoring set up
- [ ] Backups configured

---

**Project Status**: ✅ Complete Structure Ready for Development

**Estimated Development Time**: 4-6 weeks (1 dev) | 2-3 weeks (2-3 devs)

**Difficulty Level**: Intermediate (Good for learning full-stack)

