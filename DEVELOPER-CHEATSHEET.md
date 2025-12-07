# 📊 Developer Cheat Sheet & Quick Reference

## 🎯 Component Dependency Map

```
┌─────────────────────────────────────────────────────────┐
│                      App.jsx                            │
│                   (Root Component)                      │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │   GameContext      │
    │  (State Provider)  │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │     Layout.jsx     │
    │  (Screen Router)   │
    └────────┬───────────┘
             │
    ┌────────┼───────────┬──────────────┐
    ▼        ▼           ▼              ▼
┌────────┐ ┌──────┐ ┌────────┐ ┌─────────┐
│ Home   │ │ Mode │ │ Game   │ │ Podium  │
│ Screen │ │Screen│ │ Screen │ │ Screen  │
└────────┘ └──────┘ └────────┘ └─────────┘
                         │
        ┌────────────────┼──────────┐
        ▼                ▼          ▼
    ┌────────┐     ┌──────────┐ ┌────────┐
    │ Board  │     │ CardModal│ │Sidebar │
    └────────┘     └──────────┘ └────────┘
        │
    ┌───┴─────────────────┐
    ▼ (73 times)          ▼
  ┌────────┐      ┌───────────┐
  │ Square │      │ Dice/UI   │
  └────────┘      └───────────┘
```

---

## 🔄 State Flow Diagram

```
┌──────────────────────────────────────────────────┐
│          GameContext.js (useReducer)             │
│                                                  │
│  State:                                          │
│  ├─ currentScreen: 'home'|'mode'|'game'|'podium'│
│  ├─ mode: 'solo'|'team'                         │
│  ├─ players: [{name, score}, ...]               │
│  ├─ playerPositions: {0: 5, 1: 8, ...}          │
│  ├─ boardSquares: ['start', 'easy', ...]        │
│  └─ gameActive: true|false                      │
└──────────────────────────────────────────────────┘
         │
         │ Dispatches Actions:
         ├─ SWITCH_SCREEN(screen)
         ├─ SET_MODE(mode)
         ├─ INITIALIZE_GAME(data)
         ├─ UPDATE_SCORE(playerIdx, points)
         ├─ MOVE_PLAYER(playerIdx, newPos)
         ├─ NEXT_PLAYER()
         ├─ END_GAME(topScores)
         └─ RESET_GAME()
         │
         ▼
    ┌─────────────────┐
    │  All Components │
    │ (via useContext)│
    └─────────────────┘
```

---

## 🎮 Game Engine Flow

```
Start Game
    │
    ▼
┌──────────────────┐
│ Initialize Board │ → generateBoard() → Returns array of 73 squares
└──────────┬───────┘
           │
           ▼
    ┌───────────────┐
    │ Roll Dice     │ → Random 1-6
    └───────┬───────┘
            │
            ▼
    ┌──────────────────┐
    │ Move Player      │ → Current position + dice result
    └───────┬──────────┘
            │
            ▼
    ┌──────────────────────┐
    │ Check Square Type    │
    └─┬──────┬──────┬──────┬───┬───┬─────┬─────┐
      │      │      │      │   │   │     │     │
      ▼      ▼      ▼      ▼   ▼   ▼     ▼     ▼
    Easy  Medium  Hard  Random Trap Risk Start End
      │      │      │      │    │    │
      └──────┴──────┴──────┴────┘    │
             │                       │
             ▼                       │
    ┌──────────────────┐              │
    │ Show Question    │──────────────┤
    └──────┬───────────┘              │
           │                          │
           ▼                          │
    ┌──────────────────┐              │
    │ Start Timer      │              │
    └──────┬───────────┘              │
           │                          │
           ▼                          │
    ┌─────────────────────────┐       │
    │ User Submits Answer     │       │
    └──────┬──────────────────┘       │
           │                          │
        ┌──┴──┐                       │
        ▼     ▼                       │
      Yes    No                      │
        │     │                       │
        ▼     ▼                       │
      +Pts  +0pts                    │
        │     │                       │
        └─────┼───────────────────────┘
              │
              ▼
    ┌─────────────────────┐
    │ Check Milestone     │
    │ (10,20,35,50,70,90) │
    └─────────┬───────────┘
              │
              ▼
    ┌──────────────────┐
    │ Update UI/Score  │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────┐
    │ Next Player Turn │
    └──────┬───────────┘
           │
    ┌──────┴──────┐
    │             │
    ▼             ▼
   End?          Roll Again
    │
    ▼
Podium Screen
```

---

## 🔗 API Data Flow

```
Frontend (React)              Backend (Express)         Database (MongoDB)
    │                                │                        │
    │  POST /api/game/start          │                        │
    ├──────────────────────────────>│                        │
    │                               │  Create GameSession     │
    │                               ├───────────────────────>│
    │                               │< ────── Game ID ───────│
    │<──── Game Object ──────────────│                        │
    │                               │                        │
    │  POST /api/questions/random    │                        │
    │  ?difficulty=medium            │                        │
    ├──────────────────────────────>│                        │
    │                               │  Query Questions       │
    │                               ├───────────────────────>│
    │                               │< ── Random Question ───│
    │<──── Question ──────────────────│                        │
    │                               │                        │
    │  POST /api/game/answer         │                        │
    │  {answer, isCorrect}           │                        │
    ├──────────────────────────────>│                        │
    │                               │  Calculate Points      │
    │                               │  Update GameSession    │
    │                               ├───────────────────────>│
    │<──── {points, newScore} ────────│                        │
    │                               │                        │
    │  POST /api/game/end            │                        │
    ├──────────────────────────────>│                        │
    │                               │  Create Scores Docs    │
    │                               ├───────────────────────>│
    │<──── {ranking, medals} ─────────│                        │
```

---

## 🎨 CSS Variables Map

```
:root {
  /* Colors */
  --color-red-main: #A50606
  --color-yellow: #FFDC24
  --color-green-dark: #00625D
  --color-green-mint: #A8FFD6
  
  /* Square Type Colors */
  --easy-color: #56BF7C
  --medium-color: #FFDC24
  --hard-color: #A50606
  --random-color: #FFFFFF
  --trap-color: #2563EB
  --risk-color: #FF8C00
  
  /* Typography */
  --font-title: 'Kooperativ'
  --font-subtitle: 'Roca One'
  --font-body: 'Caudex'
  
  /* Animations */
  --duration-fast: 150ms
  --duration-normal: 300ms
  
  /* Spacing */
  --space-xs: 4px
  --space-sm: 8px
  --space-md: 16px
  --space-lg: 24px
  --space-xl: 32px
}
```

---

## 📊 Database Schema Map

```
┌─────────────────────┐
│     QUESTIONS       │
├─────────────────────┤
│ _id: ObjectId       │
│ question: String    │
│ difficulty: Enum    │ Easy|Medium|Hard
│ options: Array      │ [{text, isCorrect}]
│ timeLimit: Number   │ 15-25 seconds
│ category: String    │ Epistemology
│ createdAt: Date     │
└─────────────────────┘

┌──────────────────────┐
│   GAME_SESSIONS      │
├──────────────────────┤
│ _id: ObjectId        │
│ gameId: String       │ Unique ID
│ mode: Enum           │ solo|team
│ players: Array       │ [{playerId, name, score}]
│ boardState: Array    │ [73 square types]
│ currentPlayer: Index │
│ status: Enum         │ active|completed
│ startedAt: Date      │
│ completedAt: Date    │
└──────────────────────┘

┌─────────────────────┐
│      SCORES         │
├─────────────────────┤
│ _id: ObjectId       │
│ playerId: Ref       │ → PLAYERS
│ gameId: Ref         │ → GAME_SESSIONS
│ finalScore: Number  │
│ rank: Number        │ 1, 2, 3...
│ mode: String        │ solo|team
│ completedAt: Date   │
└─────────────────────┘

┌─────────────────────┐
│      PLAYERS        │
├─────────────────────┤
│ _id: ObjectId       │
│ name: String        │
│ email: String       │
│ totalGames: Number  │
│ bestScore: Number   │
│ createdAt: Date     │
└─────────────────────┘
```

---

## 🧩 Hook Composition Pattern

```
useGameLogic()
├─ Uses: useContext(GameContextAPI)
├─ Returns: {
│   ├─ startGame(mode)
│   ├─ movePlayer(steps)
│   ├─ getQuestion(difficulty)
│   ├─ submitAnswer(isCorrect)
│   ├─ endGame()
│   └─ getMotivationalMessage(score)
└─}

useTimer(initialTime, onTimeUp)
├─ Uses: useState, useEffect, useCallback
├─ Returns: {
│   ├─ timeLeft: number
│   ├─ isRunning: boolean
│   ├─ reset(time)
│   └─ stop()
└─}

useBoardMovement()
├─ Uses: useState, useCallback
├─ Returns: {
│   ├─ currentPosition: number
│   ├─ diceValue: number
│   ├─ isMoving: boolean
│   ├─ rollDice()
│   └─ moveToPosition(steps)
└─}
```

---

## 🚀 Deployment Paths

```
Development                Production
┌──────────────┐          ┌──────────────┐
│ localhost    │          │ AWS/Heroku   │
│ :3000        │          │ (Backend)    │
│ :5000        │          │              │
└──────────────┘          └──────────────┘
       │                         │
       │                         │
    npm start                  git push
       │                         │
       ▼                         ▼
   React Dev               Vercel/Netlify
   Express Server          (Frontend)
       │                         │
       ▼                         ▼
   MongoDB Local           MongoDB Atlas
   (Localhost)             (Cloud)
```

---

## ⏱️ Development Timeline (Estimated)

```
Week 1: Foundation
├─ Day 1-2: Setup & folder structure
├─ Day 3: Context API & basic hooks
├─ Day 4: Home/Mode screens
└─ Day 5: Backend initialization

Week 2: Core Features
├─ Day 1: Game board component
├─ Day 2: Card animations
├─ Day 3: Question system
├─ Day 4: Scoring logic
└─ Day 5: Backend API routes

Week 3: Integration
├─ Day 1: Connect frontend to API
├─ Day 2: Database persistence
├─ Day 3: Podium screen
├─ Day 4: Authentication (optional)
└─ Day 5: Sound effects

Week 4: Polish & Testing
├─ Day 1: Mobile responsive
├─ Day 2: Performance optimization
├─ Day 3: Bug fixes & edge cases
├─ Day 4: Testing (unit + integration)
└─ Day 5: Deployment readiness
```

---

## 🔍 Debugging Checklist

- [ ] Check browser console for errors
- [ ] Check backend server terminal for logs
- [ ] Verify MongoDB connection string
- [ ] Check CORS settings
- [ ] Verify API endpoints in postman
- [ ] Check state in React DevTools
- [ ] Verify environment variables loaded
- [ ] Check network tab for failed requests
- [ ] Test with different screen sizes
- [ ] Test with no internet (offline)
- [ ] Clear browser cache/storage
- [ ] Check component prop types
- [ ] Verify hook dependencies

---

## 📚 Code Quality Checklist

- [ ] ESLint configured
- [ ] Prettier formatting
- [ ] Components under 300 lines
- [ ] No console.log in production
- [ ] No hardcoded values
- [ ] Error boundary implemented
- [ ] Loading states added
- [ ] Accessibility (a11y) basics
- [ ] Performance profiling done
- [ ] No memory leaks
- [ ] Tests written (target: 70%+ coverage)

---

## 🎓 Learning Resources

- **React**: https://react.dev
- **Express**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Mongoose**: https://mongoosejs.com
- **Axios**: https://axios-http.com
- **CSS Grid/Flexbox**: https://css-tricks.com
- **JavaScript Async**: https://javascript.info
- **REST APIs**: https://restfulapi.net

---

## 🤝 Team Communication

```
Frontend Dev → Backend Dev
   │               │
   ├─ API Contract Agreement
   │  ├─ Endpoint paths
   │  ├─ Request/response formats
   │  └─ Error handling
   │
   ├─ Database Schema Review
   │  ├─ Collections
   │  ├─ Fields
   │  └─ Relationships
   │
   └─ Integration Testing
      ├─ Mock data
      ├─ Error scenarios
      └─ Performance testing
```

---

## ✨ Pro Tips

1. **Use API Mocking First**: Start frontend without backend
2. **Database Indexes**: Add indexes on frequently queried fields
3. **Caching**: Cache questions to reduce DB queries
4. **Lazy Loading**: Load components on demand
5. **Error Boundaries**: Wrap components to catch errors
6. **Loading States**: Always show feedback during requests
7. **Validation**: Validate on frontend AND backend
8. **Logging**: Log important events for debugging
9. **Pagination**: Load scores/questions in batches
10. **Compression**: Gzip assets for faster loading

