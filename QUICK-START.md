# 🎮 EPISTEMIA Game - Quick Start Guide

## ✅ What's Been Built

### Backend (Express.js + MongoDB)
- ✓ API server (port 5000)
- ✓ MongoDB models (Question, GameSession, Score, Player)
- ✓ Game routes & controllers
- ✓ Sample questions inserted

### Frontend (React + Vite)
- ✓ React 18 setup
- ✓ Game context (global state)
- ✓ 4 screens (Home, Mode, Game, Podium)
- ✓ Components (Board, Cards, UI)
- ✓ Hooks (useGameLogic, useTimer)
- ✓ API integration ready

---

## 🚀 How to Run

### Terminal 1: Backend Server

```bash
cd c:\Users\jmem\OneDrive\Desktop\FA 2025\Epistemia\backend
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
📍 API endpoint: http://localhost:5000/api
```

### Terminal 2: Frontend Dev Server

```bash
cd c:\Users\jmem\OneDrive\Desktop\FA 2025\Epistemia\frontend
npm run dev
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🎮 How to Play

1. **Open Browser**: Go to `http://localhost:5173`
2. **Click "Jouer"**: Start the game
3. **Select Mode**: Choose Solo or Team
4. **Enter Names**: Add player names
5. **Roll Dice**: Click "Lancer le dé"
6. **Answer Questions**: Pick the correct answer
7. **Reach End**: Get to square 73
8. **View Podium**: See final rankings

---

## 📁 Project Structure

```
epistemia-game/
├── backend/
│   ├── src/
│   │   ├── server.js (Express entry point)
│   │   ├── config/database.js (MongoDB connection)
│   │   ├── models/ (Question, GameSession, Score, Player)
│   │   ├── controllers/gameController.js
│   │   ├── routes/gameRoutes.js
│   │   ├── services/gameService.js
│   │   ├── middleware/errorHandler.js
│   │   └── data/insertQuestions.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx (Root component)
│   │   ├── main.jsx (Entry point)
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Screens/ (Home, Mode, Game, Podium)
│   │   │   ├── Board/ (GameBoard, Square)
│   │   │   ├── Cards/ (CardModal)
│   │   │   ├── UI/ (Button, DiceRoller, ScoreDisplay, PlayersList)
│   │   │   └── Podium/ (PodiumPosition)
│   │   ├── context/GameContext.jsx (Global state)
│   │   ├── hooks/ (useGameLogic, useTimer)
│   │   ├── services/api.js (API calls)
│   │   ├── utils/
│   │   │   ├── constants.js (Colors, messages, config)
│   │   │   └── gameEngine.js (Game logic)
│   │   └── styles/ (index.css, screens.css, board.css, etc.)
│   ├── package.json
│   ├── vite.config.js
│   ├── .env
│   └── index.html
│
├── DEVELOPER-CHEATSHEET.md (Your docs)
├── PROJECT-STRUCTURE.md
├── FRONTEND-CORE-FILES.md
└── ... (other docs)
```

---

## 🔧 Configuration

### Backend `.env`
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/epistemia
NODE_ENV=development
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📊 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/game/start` | Start new game |
| GET | `/api/game/question` | Get question |
| POST | `/api/game/answer` | Submit answer |
| POST | `/api/game/end` | End game |
| GET | `/api/game/leaderboard` | Get top 10 scores |

---

## 🎨 Game Features

### Board
- 73 interactive squares
- 9x9 grid layout
- Color-coded by difficulty

### Difficulties
- 🟢 **Easy** (Green): 1 point
- 🟡 **Medium** (Yellow): 3 points
- 🔴 **Hard** (Red): 5 points
- ⚪ **Random** (White): 5 points
- 🟠 **Risk** (Orange): Bet your points
- 🔵 **Trap** (Blue): Move backward

### Screens
- **Home**: Welcome screen with rules
- **Mode**: Solo or Team selection
- **Game**: Main gameplay with board and controls
- **Podium**: Final rankings (top 3)

---

## 🧪 Testing the Game

### 1. Insert More Questions
Edit `backend/src/data/sampleQuestions.js` and run:
```bash
cd backend
node src/data/insertQuestions.js
```

### 2. Check MongoDB
```bash
mongosh
use epistemia
db.questions.find()
db.gamesessions.find()
db.scores.find()
```

### 3. Test API with Postman
- **Base URL**: `http://localhost:5000/api`
- **Health Check**: `GET /health`

---

## 🐛 Troubleshooting

### Port 5000 already in use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

### MongoDB connection failed
```bash
# Check MongoDB status
mongod --version

# Start MongoDB
mongod
```

### Frontend won't load API
- Check VITE_API_URL in frontend/.env
- Ensure backend is running
- Check browser console (F12)

### CORS errors
Backend already has CORS enabled. If issues persist, check backend/src/server.js

---

## 📝 Next Steps

1. ✅ Both servers are running
2. ✅ Play a test game
3. ✅ Add more questions to `backend/src/data/sampleQuestions.js`
4. ✅ Customize styles in `frontend/src/styles/`
5. ✅ Deploy when ready

---

## 🚢 Deployment

### Backend (Heroku)
```bash
cd backend
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy 'dist' folder
```

---

## 📞 Support

For issues:
1. Check browser console (F12)
2. Check backend terminal output
3. Verify .env files
4. Check MongoDB connection
5. Review error messages

**Enjoy the game! 🎓🎮**
