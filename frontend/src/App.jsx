import React, { useEffect, useState } from 'react';
import GameContext from './context/GameContext';
import Layout from './components/Layout';
import LoadingScreen from './components/UI/LoadingScreen';
import { preloadSounds } from './services/sound';
import './styles/index.css';
import './styles/loading.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Preload common sounds to reduce latency
    preloadSounds([
      'menu-principal.mp3',
      'lancement-de-de.mp3',
      'mouvement-du-pion.mp3',
      'carte-tiree.mp3',
      'revelation-des-options.mp3',
      'bonne-reponse.wav',
      'mauvaise-reponse.mp3',
      'temps-ecoule.mp3',
      '10-secondes.wav',
      'debut-de-partie.mp3',
      'victoire.wav'
    ]);

    // Show animated loading screen for a short time (Awwwards-like)
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <GameContext>
      <Layout />
    </GameContext>
  );
}

export default App;
