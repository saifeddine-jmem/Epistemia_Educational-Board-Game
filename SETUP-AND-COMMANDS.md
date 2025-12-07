# 🚀 Complete Setup & Development Guide

## 📦 Installation & Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB (local or Atlas)
- Git

---

## 🔧 Frontend Setup

### 1. Create React App

```bash
# Navigate to project root
cd epistemia-game

# Create React app using Vite (faster) or CRA
npm create vite@latest frontend -- --template react
cd frontend

# Or using Create React App
npx create-react-app frontend
cd frontend
```

### 2. Install Dependencies

```bash
npm install
npm install axios react-router-dom
npm install --save-dev sass
```

### 3. Create Folder Structure

```bash
mkdir -p src/components/{Screens,Board,Cards,UI,Podium}
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/styles
mkdir -p src/assets/{audio,images,fonts}
mkdir -p src/services
mkdir -p src/context
```

### 4. Environment Setup

Create `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

### 5. Start Development Server

```bash
npm start
# or for Vite:
npm run dev
```

---

## 🔌 Backend Setup

### 1. Initialize Backend

```bash
cd ../backend
npm init -y
```

### 2. Install Dependencies

```bash
npm install express cors dotenv mongoose jsonwebtoken bcryptjs
npm install --save-dev nodemon jest
```

### 3. Create Folder Structure

```bash
mkdir -p src/{config,models,routes,controllers,middleware,services,utils,data}
```

### 4. Environment Setup

Create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/epistemia
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

### 5. Update package.json Scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  }
}
```

### 6. Start Backend Server

```bash
npm run dev
# Server runs on http://localhost:5000
```

---

## 📊 Database Setup (MongoDB)

### Option A: Local MongoDB

```bash
# Install MongoDB
# macOS
brew install mongodb-community

# Windows
# Download from https://www.mongodb.com/try/download/community

# Start MongoDB
mongod

# Or with brew
brew services start mongodb-community
```

### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create account and free cluster
3. Get connection string
4. Update `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/epistemia
```

### Create Initial Collections

```bash
# Connect to MongoDB
mongo

# Or in MongoDB Compass, create database 'epistemia' with collections:
# - players
# - questions
# - gamesessions
# - scores
```

---

## 📝 Sample Data Insertion

### Insert Sample Questions

Create `backend/src/data/insertQuestions.js`:

```js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  {
    question: 'Qu\'est-ce que l\'épistémologie?',
    difficulty: 'easy',
    options: [
      { text: 'Étude du savoir', isCorrect: true },
      { text: 'Étude des émotions', isCorrect: false },
      { text: 'Étude des mathématiques', isCorrect: false }
    ],
    timeLimit: 15
  },
  {
    question: 'Quel philosophe a fondé le positivisme?',
    difficulty: 'easy',
    options: [
      { text: 'Auguste Comte', isCorrect: true },
      { text: 'Platon', isCorrect: false },
      { text: 'Aristote', isCorrect: false }
    ],
    timeLimit: 15
  },
  // Add more questions...
];

async function insertQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Question.insertMany(sampleQuestions);
    console.log('✅ Questions inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error inserting questions:', error);
    process.exit(1);
  }
}

insertQuestions();
```

Run:
```bash
node src/data/insertQuestions.js
```

---

## 🎯 Running Both Servers

### Terminal 1: Backend
```bash
cd backend
npm run dev
# Output: 🚀 Server running on http://localhost:5000
```

### Terminal 2: Frontend
```bash
cd frontend
npm start
# Output: Compiled successfully!
# On http://localhost:3000
```

### Test Connection
Frontend should successfully make API calls to backend.

---

## ✅ Project Checklist

### Phase 1: Foundation (Week 1)
- [ ] React project scaffolded
- [ ] Express backend initialized
- [ ] MongoDB connected
- [ ] Components folder structure created
- [ ] Basic component files created
- [ ] Context API setup for state
- [ ] Hooks created (useGameLogic, useTimer, etc.)
- [ ] API client configured

### Phase 2: Core Features (Week 2)
- [ ] All screen components implemented
- [ ] Game board rendering complete
- [ ] Card flip animations working
- [ ] Dice roller functional
- [ ] Score system connected
- [ ] Backend routes implemented
- [ ] Database models working
- [ ] API endpoints tested

### Phase 3: Integration (Week 3)
- [ ] Frontend connected to backend
- [ ] Authentication system
- [ ] Score persistence
- [ ] Leaderboard functional
- [ ] Sound effects integrated
- [ ] Player data saved

### Phase 4: Polish (Week 4)
- [ ] Responsive design
- [ ] Mobile optimization
- [ ] Performance tuning
- [ ] Error handling
- [ ] Unit tests written
- [ ] Integration tests
- [ ] Deployment ready

---

## 🧪 Testing

### Frontend Testing

```bash
cd frontend
npm install --save-dev @testing-library/react jest
```

Create `frontend/src/__tests__/components.test.js`:

```js
import { render, screen } from '@testing-library/react';
import HomeScreen from '../components/Screens/HomeScreen';

describe('HomeScreen', () => {
  it('renders correctly', () => {
    render(<HomeScreen />);
    expect(screen.getByText('EPISTEMIA')).toBeInTheDocument();
  });
});
```

Run tests:
```bash
npm test
```

### Backend Testing

```bash
cd backend
npm test
```

---

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)

```bash
cd frontend
npm run build
# Deploy 'build' folder to Vercel or Netlify
```

### Backend Deployment (Heroku/Railway)

```bash
cd backend

# Create Procfile
echo "web: npm start" > Procfile

# Deploy
git push heroku main
```

### Environment Variables on Production

Set on platform:
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=secure_random_key
NODE_ENV=production
```

---

## 📚 Useful Commands

### Frontend

```bash
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (one-way)
npm run eject
```

### Backend

```bash
# Start with auto-reload
npm run dev

# Start production
npm start

# Run tests
npm test

# Insert sample data
node src/data/insertQuestions.js
```

### Database

```bash
# Connect to local MongoDB
mongo

# Check databases
show dbs

# Use epistemia database
use epistemia

# Check collections
show collections

# View questions
db.questions.find()

# Clear data
db.questions.deleteMany({})
```

### Git Commands

```bash
# Clone repository
git clone https://github.com/your-repo/epistemia-game.git

# Create branch
git checkout -b feature/component-name

# Stage changes
git add .

# Commit
git commit -m "Add component description"

# Push
git push origin feature/component-name

# Pull request on GitHub
```

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: "MongoDB connection error"
**Solution:**
```bash
# Check MongoDB is running
ps aux | grep mongod

# Start MongoDB
mongod

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/epistemia
```

### Issue: "CORS error"
**Solution:**
In `backend/server.js`:
```js
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### Issue: "API not responding"
**Solution:**
1. Check backend is running on port 5000
2. Check `REACT_APP_API_URL` in frontend `.env`
3. Check firewall settings
4. Check error logs in terminal

---

## 📊 API Testing with Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create collection `Epistemia`
3. Add requests:

```
GET http://localhost:5000/health
GET http://localhost:5000/api/questions
POST http://localhost:5000/api/game/start
{
  "mode": "solo"
}
```

---

## 📖 Documentation Files to Create

1. **API.md** - All endpoints documentation
2. **COMPONENT-DOCS.md** - Component API reference
3. **DEVELOPER-GUIDE.md** - How to extend
4. **DATABASE-SCHEMA.md** - Data models
5. **TROUBLESHOOTING.md** - Common issues
6. **DEPLOYMENT.md** - Production setup

---

## 🔗 Project Links

### Frontend Structure
- Components: `src/components/`
- Hooks: `src/hooks/`
- Context: `src/context/`
- Styles: `src/styles/`

### Backend Structure
- Controllers: `src/controllers/`
- Models: `src/models/`
- Routes: `src/routes/`
- Services: `src/services/`

### Configuration
- Frontend: `frontend/.env`
- Backend: `backend/.env`
- Root: `docker-compose.yml`

---

## 📞 Support Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Mongoose ODM](https://mongoosejs.com)
- [Axios HTTP Client](https://axios-http.com)

---

## 🎓 Learning Path

1. **Week 1**: Learn React hooks & Context API
2. **Week 2**: Learn Express routing & middleware
3. **Week 3**: Learn MongoDB & Mongoose
4. **Week 4**: Build and integrate components

---

## ✨ Quick Start (One Command)

```bash
#!/bin/bash
# Start both servers automatically
(cd backend && npm run dev) &
(cd frontend && npm start) &
wait
```

Save as `start.sh` and run:
```bash
chmod +x start.sh
./start.sh
```

