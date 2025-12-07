// Sound helper that loads files from `src/assets/sounds` using Vite's import.meta.glob
// It builds a mapping from filename -> emitted URL so callers can play by filename.

const cache = new Map();

// import all files from ../assets/sounds and map their filenames to URLs
const modules = import.meta.glob('../assets/sounds/*', { as: 'url', eager: true });
const urlMap = {};
for (const p in modules) {
  const url = modules[p];
  const parts = p.split('/');
  const filename = parts[parts.length - 1];
  urlMap[filename] = url;
}

export function preloadSounds(list = []) {
  list.forEach(name => {
    const url = urlMap[name];
    if (!url) return;
    if (!cache.has(name)) {
      const audio = new Audio(url);
      cache.set(name, audio);
      audio.load();
    }
  });
}

export function playSound(name, { volume = 1.0, loop = false } = {}) {
  try {
    const url = urlMap[name];
    if (!url) return; // sound not found
    let audio = cache.get(name);
    if (!audio) {
      audio = new Audio(url);
      cache.set(name, audio);
    }
    // Only reset if not already playing with same loop setting
    if (audio.paused || audio.loop !== loop) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = volume;
      audio.loop = loop;
      audio.play().catch(() => {});
    }
  } catch (err) {
    // ignore
  }
}

export function stopSound(name) {
  try {
    const audio = cache.get(name);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      cache.delete(name);
    }
  } catch (err) {
    // ignore
  }
}

export default {
  preloadSounds,
  playSound
};
