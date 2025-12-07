# 📁 Epistemia Game - Project Structure

## Full Project Tree

```
epistemia-game/
│
├── 📂 frontend/
│   ├── 📂 public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── logo.svg
│   │
│   ├── 📂 src/
│   │   ├── 📂 components/
│   │   │   ├── 📂 Screens/
│   │   │   │   ├── HomeScreen.jsx
│   │   │   │   ├── ModeScreen.jsx
│   │   │   │   ├── GameScreen.jsx
│   │   │   │   └── PodiumScreen.jsx
│   │   │   │
│   │   │   ├── 📂 Board/
│   │   │   │   ├── GameBoard.jsx
│   │   │   │   ├── Square.jsx
│   │   │   │   └── Pion.jsx
│   │   │   │
│   │   │   ├── 📂 Cards/
│   │   │   │   ├── CardModal.jsx
│   │   │   │   ├── QuestionCard.jsx
│   │   │   │   └── ResultCard.jsx
│   │   │   │
│   │   │   ├── 📂 UI/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── DiceRoller.jsx
│   │   │   │   ├── Timer.jsx
│   │   │   │   ├── ScoreDisplay.jsx
│   │   │   │   └── PlayersList.jsx
│   │   │   │
│   │   │   ├── 📂 Podium/
│   │   │   │   ├── PodiumPosition.jsx
│   │   │   │   └── Medal.jsx
│   │   │   │
│   │   │   └── Layout.jsx
│   │   │
│   │   ├── 📂 hooks/
│   │   │   ├── useGameLogic.js
│   │   │   ├── useCardAnimation.js
│   │   │   ├── useTimer.js
│   │   │   ├── useBoardMovement.js
│   │   │   └── useScoring.js
│   │   │
│   │   ├── 📂 utils/
│   │   │   ├── constants.js
│   │   │   ├── gameEngine.js
│   │   │   ├── boardGenerator.js
│   │   │   ├── questionManager.js
│   │   │   ├── scoringSystem.js
│   │   │   └── audioManager.js
│   │   │
│   │   ├── 📂 styles/
│   │   │   ├── index.css
│   │   │   ├── variables.css
│   │   │   ├── screens.css
│   │   │   ├── board.css
│   │   │   ├── cards.css
│   │   │   ├── ui.css
│   │   │   ├── animations.css
│   │   │   └── responsive.css
│   │   │
│   │   ├── 📂 assets/
│   │   │   ├── 📂 audio/
│   │   │   │   ├── loading.mp3
│   │   │   │   ├── menu.mp3
│   │   │   │   ├── dice.mp3
│   │   │   │   ├── correct.wav
│   │   │   │   ├── incorrect.mp3
│   │   │   │   └── victory.wav
│   │   │   │
│   │   │   ├── 📂 images/
│   │   │   │   ├── logo.png
│   │   │   │   ├── medals/
│   │   │   │   │   ├── gold.svg
│   │   │   │   │   ├── silver.svg
│   │   │   │   │   └── bronze.svg
│   │   │   │   └── icons/
│   │   │   │       ├── solo.svg
│   │   │   │       ├── team.svg
│   │   │   │       └── trophy.svg
│   │   │   │
│   │   │   └── 📂 fonts/
│   │   │       ├── Kooperativ.ttf
│   │   │       ├── RocaOne.ttf
│   │   │       └── Caudex.ttf
│   │   │
│   │   ├── 📂 services/
│   │   │   ├── api.js
│   │   │   ├── gameService.js
│   │   │   ├── playerService.js
│   │   │   └── questionService.js
│   │   │
│   │   ├── 📂 context/
│   │   │   ├── GameContext.jsx
│   │   │   └── PlayerContext.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   │
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── 📂 backend/
│   ├── 📂 src/
│   │   ├── 📂 config/
│   │   │   ├── database.js
│   │   │   ├── env.js
│   │   │   └── cors.js
│   │   │
│   │   ├── 📂 models/
│   │   │   ├── Player.js
│   │   │   ├── Question.js
│   │   │   ├── GameSession.js
│   │   │   ├── Score.js
│   │   │   └── User.js
│   │   │
│   │   ├── 📂 routes/
│   │   │   ├── gameRoutes.js
│   │   │   ├── playerRoutes.js
│   │   │   ├── questionRoutes.js
│   │   │   ├── scoreRoutes.js
│   │   │   └── authRoutes.js
│   │   │
│   │   ├── 📂 controllers/
│   │   │   ├── gameController.js
│   │   │   ├── playerController.js
│   │   │   ├── questionController.js
│   │   │   ├── scoreController.js
│   │   │   └── authController.js
│   │   │
│   │   ├── 📂 middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── validation.js
│   │   │   └── logging.js
│   │   │
│   │   ├── 📂 services/
│   │   │   ├── gameService.js
│   │   │   ├── playerService.js
│   │   │   ├── questionService.js
│   │   │   ├── scoringService.js
│   │   │   └── authService.js
│   │   │
│   │   ├── 📂 utils/
│   │   │   ├── logger.js
│   │   │   ├── validators.js
│   │   │   └── helpers.js
│   │   │
│   │   ├── 📂 data/
│   │   │   ├── questions.json
│   │   │   ├── boardConfig.json
│   │   │   └── scoringRules.json
│   │   │
│   │   └── server.js
│   │
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── 📂 docs/
│   ├── API.md
│   ├── DEVELOPER-GUIDE.md
│   ├── SETUP.md
│   ├── DATABASE-SCHEMA.md
│   └── COMPONENT-DOCS.md
│
├── 📂 tests/
│   ├── 📂 frontend/
│   │   ├── components.test.js
│   │   └── hooks.test.js
│   │
│   ├── 📂 backend/
│   │   ├── gameController.test.js
│   │   └── scoringService.test.js
│   │
│   └── integration/
│       └── gameFlow.test.js
│
├── docker-compose.yml
├── README.md
├── .gitignore
└── package.json (root)
```

---

## 🎯 Architecture Overview

### Frontend Stack
- **Framework**: React 18+
- **State Management**: Context API + Custom Hooks
- **Styling**: CSS3 (Variables, Flexbox, Grid)
- **HTTP Client**: Axios
- **Build Tool**: Vite or Create React App

### Backend Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (or PostgreSQL)
- **Authentication**: JWT
- **Validation**: Joi or Yup

---

## 📊 Data Flow Architecture

```
┌─────────────────────┐
│   React Frontend    │
│  (Components/Hooks) │
└──────────┬──────────┘
           │
           ├─ useGameLogic (Game State)
           ├─ useTimer (Countdown)
           ├─ useBoardMovement (Position)
           └─ useScoring (Points)
           │
    ┌──────▼──────────┐
    │  API Services   │
    │  (Axios Client) │
    └──────┬──────────┘
           │ REST API Calls
           │
    ┌──────▼──────────────────┐
    │   Express Backend       │
    │  (Controllers/Services) │
    └──────┬──────────────────┘
           │
    ┌──────▼──────────────────┐
    │  Database (MongoDB)     │
    │  - Players              │
    │  - Questions            │
    │  - Game Sessions        │
    │  - Scores               │
    └─────────────────────────┘
```

---

## 🔧 Component Hierarchy

```
<App>
├── <GameContext>
│   └── <Layout>
│       ├── <HomeScreen>
│       ├── <ModeScreen>
│       ├── <GameScreen>
│       │   ├── <GameBoard>
│       │   │   └── <Square> (x73)
│       │   ├── <Sidebar>
│       │   │   ├── <ScoreDisplay>
│       │   │   └── <PlayersList>
│       │   │       └── <PlayerItem>
│       │   └── <DiceRoller>
│       │
│       ├── <CardModal>
│       │   ├── <QuestionCard>
│       │   └── <ResultCard>
│       │
│       └── <PodiumScreen>
│           └── <PodiumPosition> (x3)
│               └── <Medal>
└── <Timer>
```

---

## 🚀 Key Modules

### Frontend Hooks
- `useGameLogic()` - Main game state & logic
- `useCardAnimation()` - Card flip animations
- `useTimer()` - Countdown & time management
- `useBoardMovement()` - Player position & movement
- `useScoring()` - Points calculation & milestones

### Backend Controllers
- `gameController` - Game lifecycle (start, move, end)
- `playerController` - Player management
- `questionController` - Question retrieval & filtering
- `scoreController` - Scoring & rankings
- `authController` - Authentication

### Utilities
- `constants.js` - Colors, messages, configurations
- `gameEngine.js` - Game rules & mechanics
- `boardGenerator.js` - Board creation (73 squares)
- `questionManager.js` - Question database
- `scoringSystem.js` - Points & milestones

---

## 📋 File Purposes

| File | Purpose |
|------|---------|
| `GameContext.jsx` | Global game state using React Context |
| `useGameLogic.js` | Main game state management hook |
| `gameService.js` (frontend) | API calls for game operations |
| `gameService.js` (backend) | Core game logic & rules |
| `constants.js` | Design colors, messages, configurations |
| `questionManager.js` | Question database & filtering |
| `scoringSystem.js` | Points calculation & milestones |
| `AudioManager.js` | Sound effects management |

---

## 🔌 API Endpoints

```
POST   /api/game/start           - Start new game
POST   /api/game/move            - Move player & get square result
POST   /api/game/answer          - Submit answer
POST   /api/game/end             - End game & save score

GET    /api/players              - Get all players
POST   /api/players              - Create player
PUT    /api/players/:id          - Update player

GET    /api/questions            - Get all questions
GET    /api/questions/:difficulty - Get by difficulty
GET    /api/questions/random     - Get random question

GET    /api/scores               - Get leaderboard
GET    /api/scores/:playerId     - Get player scores
POST   /api/scores               - Save final score

POST   /api/auth/register        - User registration
POST   /api/auth/login           - User login
POST   /api/auth/logout          - User logout
```

---

## 🎨 Design System Files

```
variables.css
├── Colors
│   ├── --color-red-main: #A50606
│   ├── --color-yellow: #FFDC24
│   ├── --color-green-mint: #A8FFD6
│   └── ... (13+ colors)
│
├── Typography
│   ├── --font-title: 'Kooperativ'
│   ├── --font-subtitle: 'Roca One'
│   └── --font-body: 'Caudex'
│
├── Spacing
│   ├── --space-xs: 4px
│   ├── --space-sm: 8px
│   └── ... (8 spacing values)
│
└── Animations
    ├── --duration-fast: 150ms
    ├── --duration-normal: 300ms
    └── --ease-standard: cubic-bezier(...)
```

---

## 🚦 Development Roadmap

### Phase 1: MVP (Week 1-2)
- ✅ Scaffold React project
- ✅ Create core components (Screens, Board, Cards)
- ✅ Implement game logic hooks
- ✅ Setup Express backend

### Phase 2: Features (Week 3-4)
- ✅ Authentication system
- ✅ Database integration
- ✅ Score persistence
- ✅ Sound effects

### Phase 3: Polish (Week 5-6)
- ✅ Performance optimization
- ✅ Animations & transitions
- ✅ Mobile responsiveness
- ✅ Testing & debugging

---

## 📦 Dependencies

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.4.0",
  "react-router-dom": "^6.8.0"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "mongoose": "^7.0.0",
  "dotenv": "^16.0.3",
  "jsonwebtoken": "^9.0.0",
  "cors": "^2.8.5"
}
```

---

## 🔐 Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/epistemia
JWT_SECRET=your_secret_key
NODE_ENV=development
```

---

## 📝 Getting Started Commands

```bash
# Clone repo
git clone https://github.com/your-repo/epistemia-game.git

# Frontend setup
cd frontend
npm install
npm start

# Backend setup (new terminal)
cd backend
npm install
npm start

# Run tests
npm test

# Build production
npm run build
```

---

## 📚 Documentation Files

- `DEVELOPER-GUIDE.md` - How to contribute & extend
- `API.md` - Complete API documentation
- `COMPONENT-DOCS.md` - Component API reference
- `DATABASE-SCHEMA.md` - MongoDB/SQL schema
- `SETUP.md` - Installation & configuration

