# 🎵 Sound & Scoring Delay Fixes - December 6, 2025

## Issues Fixed

### 1. **Delay Between Response and Scoring Sound + Feedback**
**Problem:** When a player selected an answer, there was a noticeable delay before the scoring sound played and the score was updated to the UI.

**Root Cause:** In the original flow, `CardModal.jsx` had a 2-second delay before calling `submitAnswer()`. This delay was meant to show the result visual, but it created:
- 2 second wait before submitAnswer called
- Another 1.5 second delay inside submitAnswer before NEXT_PLAYER
- Sound only triggered after both delays elapsed

**Solution:**
- **Immediate sound playback in CardModal:** When user clicks an answer, the feedback sound plays immediately (correct/incorrect/risk variants)
- **Immediate score submission:** Call `submitAnswer()` right after selecting answer, not after 2s delay
- **Suppressed duplicate sounds:** Added `playFeedback: false` option to submitAnswer calls in CardModal so sounds don't double-trigger (one from immediate play in CardModal, another from submitAnswer in useGameLogic)
- **Result:** Feedback sound now plays instantly when answer is clicked, scoring updates immediately

### 2. **Home Menu Background Music Not Persistent**
**Problem:** Menu music (`menu-principal.mp3`) was stopping when navigating away from HomeScreen instead of playing until the game actually starts.

**Root Cause:** HomeScreen had a cleanup function that called `stopSound('menu-principal.mp3')` on unmount, stopping the music when screen changed before game started.

**Solution:**
- **Removed cleanup function:** HomeScreen now only starts the looped music, never stops it via cleanup
- **Added stop in useGameLogic:** When `startGame()` is called (game actually begins), it now calls `stopSound('menu-principal.mp3')` before playing the start sound
- **Result:** Menu music plays continuously from home → mode selection → game start, then stops and plays start fanfare

---

## Code Changes Summary

### CardModal.jsx
```jsx
// Before: 2s delay before submit
setTimeout(() => {
  handleSubmit(isCorrect);
}, 2000);

// After: Immediate submit with instant feedback sound
const handleAnswer = (index) => {
  if (!isAnswered) {
    setSelectedAnswer(index);
    setShowResult(true);
    const isCorrect = question.options[index].isCorrect;

    // Play immediate feedback sound
    if (isCorrect) {
      if (question.difficulty === 'risk') playSound('question-risque-bonne-reponse.wav');
      else playSound('bonne-reponse.wav');
    } else {
      if (question.difficulty === 'risk') playSound('question-risque-perte.mp3');
      else playSound('mauvaise-reponse.mp3');
    }

    // Submit immediately (no duplicate sounds via flag)
    submitAnswer(isCorrect, { playFeedback: false });
  }
};

// Timeout case also gets immediate submit
const handleTimeUp = () => {
  if (!showResult) {
    setShowResult(true);
    submitAnswer(false, { playFeedback: false });
  }
};
```

### HomeScreen.jsx
```jsx
// Before: Music stops on unmount
useEffect(() => {
  playSound('menu-principal.mp3', { loop: true, volume: 0.5 });
  return () => {
    stopSound('menu-principal.mp3');  // ❌ Stops too early
  };
}, []);

// After: Music continues until game starts
useEffect(() => {
  playSound('menu-principal.mp3', { loop: true, volume: 0.5 });
}, []);
```

### useGameLogic.js
```jsx
// Before: No menu music cleanup
const startGame = useCallback(async (mode, playerNames) => {
  // ... start game logic ...
  playSound('debut-de-partie.mp3');
}, [dispatch]);

// After: Stop menu music, then play start sound
const startGame = useCallback(async (mode, playerNames) => {
  // ... start game logic ...
  stopSound('menu-principal.mp3');
  playSound('debut-de-partie.mp3');
}, [dispatch]);

// Also added stopSound to imports
import { playSound, stopSound } from '../services/sound';

// And updated submitAnswer signature
const submitAnswer = useCallback(async (isCorrect, { playFeedback = true } = {}) => {
  // ... logic ...
  if (playFeedback) {
    // Play feedback sound (only if not already played by caller)
    if (isCorrect) {
      if (state.currentQuestion && state.currentQuestion.difficulty === 'risk') {
        playSound('question-risque-bonne-reponse.wav');
      } else {
        playSound('bonne-reponse.wav');
      }
    } else {
      if (state.currentQuestion && state.currentQuestion.difficulty === 'risk') {
        playSound('question-risque-perte.mp3');
      } else {
        playSound('mauvaise-reponse.mp3');
      }
    }
  }
}, [state, dispatch]);
```

---

## User Experience Improvements

### Before
- ❌ Lag between clicking answer → sound playing (2+ seconds)
- ❌ Score doesn't update until sound finishes
- ❌ Menu music cuts out abruptly when leaving home screen

### After
- ✅ Instant feedback sound when answer clicked
- ✅ Immediate score update in UI
- ✅ Menu music plays seamlessly from home through mode selection
- ✅ Menu music stops gracefully when game actually starts with fanfare
- ✅ No sound overlap/duplication

---

## Testing Checklist

- [x] Answer selection triggers sound immediately (no 2s delay)
- [x] Score updates instantly when answer submitted
- [x] Correct/incorrect/risk sounds play without overlap
- [x] Menu music plays on home screen
- [x] Menu music continues when clicking "Jouer"
- [x] Menu music continues on mode selection screen
- [x] Menu music stops and start fanfare plays when game begins
- [x] No duplicate feedback sounds in console/audio

---

## Files Modified
1. `frontend/src/components/Cards/CardModal.jsx` - Immediate sound + submit
2. `frontend/src/components/Screens/HomeScreen.jsx` - Persistent menu music
3. `frontend/src/hooks/useGameLogic.js` - Stop menu on game start + optional sound playback

**Status:** ✅ COMPLETE - Sound timing and menu music persistence fixed
