import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SceneryBackground from '@/components/shared/SceneryBackground';
import GameHeader from '@/components/shared/GameHeader';
import { Button } from '@/components/ui/button';

const GAME_DURATION = 30;
const DROP_INTERVAL = 800;
const DROP_FALL_DURATION = 4000;

export default function PollutionCatcher() {
  const [gameState, setGameState] = useState('idle'); // idle, playing, ended
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [drops, setDrops] = useState([]);
  const dropIdRef = useRef(0);
  const gameAreaRef = useRef(null);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setMisses(0);
    setTimeLeft(GAME_DURATION);
    setDrops([]);
    dropIdRef.current = 0;
  };

  // Timer
  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('ended');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  // Spawn drops
  useEffect(() => {
    if (gameState !== 'playing') return;
    const spawner = setInterval(() => {
      const isClean = Math.random() > 0.4;
      const id = dropIdRef.current++;
      const left = 10 + Math.random() * 75;

      setDrops(prev => [...prev, {
        id,
        isClean,
        left,
        createdAt: Date.now(),
      }]);

      // Auto-remove after fall
      setTimeout(() => {
        setDrops(prev => {
          const drop = prev.find(d => d.id === id);
          if (drop && !drop.caught) {
            if (drop.isClean) {
              setMisses(m => m + 1);
            }
          }
          return prev.filter(d => d.id !== id);
        });
      }, DROP_FALL_DURATION);
    }, DROP_INTERVAL);

    return () => clearInterval(spawner);
  }, [gameState]);

  const catchDrop = useCallback((dropId, isClean) => {
    setDrops(prev => prev.map(d =>
      d.id === dropId ? { ...d, caught: true } : d
    ));
    
    if (isClean) {
      setScore(s => s + 10);
    } else {
      setScore(s => Math.max(0, s - 5));
      setMisses(m => m + 1);
    }

    // Remove after animation
    setTimeout(() => {
      setDrops(prev => prev.filter(d => d.id !== dropId));
    }, 300);
  }, []);

  const getResultMessage = () => {
    if (score >= 200) return { text: 'Water Hero! 🌟', color: 'text-yellow-500' };
    if (score >= 100) return { text: 'Great Job! 💧', color: 'text-sky-500' };
    if (score >= 50) return { text: 'Good Try! 👍', color: 'text-emerald-500' };
    return { text: 'Keep Practicing! 💪', color: 'text-orange-500' };
  };

  return (
    <SceneryBackground variant="minimal">
      <GameHeader title="💧 Pollution Catcher" />

      <div className="px-4 pb-8 max-w-lg mx-auto">
        {gameState === 'idle' && (
          <motion.div
            className="text-center mt-12"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-4 border-sky-200">
              <p className="text-6xl mb-4">💧</p>
              <h2 className="font-display text-2xl text-sky-700 mb-3">
                Catch the Clean Water!
              </h2>
              <div className="flex justify-center gap-6 mb-6">
                <div className="text-center">
                  <div className="w-10 h-10 bg-sky-400 rounded-full mx-auto mb-1 shadow-md" />
                  <p className="text-sm font-body font-semibold text-sky-700">Clean ✓</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-green-800 rounded-full mx-auto mb-1 shadow-md" />
                  <p className="text-sm font-body font-semibold text-red-600">Polluted ✗</p>
                </div>
              </div>
              <Button
                onClick={startGame}
                className="bg-gradient-to-r from-sky-400 to-blue-500 text-white font-display text-xl 
                  px-10 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
              >
                Start! 🎮
              </Button>
            </div>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <>
            {/* Score bar */}
            <div className="flex justify-between items-center bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg border-2 border-sky-200 mb-3">
              <div className="font-display text-lg text-sky-700">
                ⭐ {score}
              </div>
              <div className="font-display text-lg text-amber-600">
                ⏱️ {timeLeft}s
              </div>
              <div className="font-display text-lg text-red-500">
                ❌ {misses}
              </div>
            </div>

            {/* Game area */}
            <div
              ref={gameAreaRef}
              className="relative bg-gradient-to-b from-sky-200/80 to-emerald-200/80 
                rounded-3xl border-4 border-sky-300 shadow-xl overflow-hidden"
              style={{ height: '60vh', minHeight: 400 }}
            >
              {/* Village at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-emerald-500 to-emerald-400/50 flex items-end justify-center gap-3 pb-2">
                <span className="text-2xl">🏠</span>
                <span className="text-3xl">🏡</span>
                <span className="text-2xl">🏠</span>
              </div>

              {/* Drops */}
              <AnimatePresence>
                {drops.filter(d => !d.caught).map(drop => (
                  <motion.button
                    key={drop.id}
                    className={`absolute w-12 h-12 rounded-full flex items-center justify-center
                      cursor-pointer shadow-lg active:scale-90 transition-transform z-10
                      ${drop.isClean 
                        ? 'bg-gradient-to-br from-sky-300 to-blue-500 border-2 border-sky-200' 
                        : 'bg-gradient-to-br from-green-800 to-gray-700 border-2 border-green-900'
                      }`}
                    style={{ left: `${drop.left}%` }}
                    initial={{ top: -50 }}
                    animate={{ top: '85%' }}
                    transition={{ duration: DROP_FALL_DURATION / 1000, ease: 'linear' }}
                    onClick={() => catchDrop(drop.id, drop.isClean)}
                  >
                    <span className="text-xl">{drop.isClean ? '💧' : '🦠'}</span>
                  </motion.button>
                ))}
              </AnimatePresence>

              {/* Caught animations */}
              <AnimatePresence>
                {drops.filter(d => d.caught).map(drop => (
                  <motion.div
                    key={`caught-${drop.id}`}
                    className="absolute font-display text-2xl pointer-events-none"
                    style={{ left: `${drop.left}%` }}
                    initial={{ top: '40%', opacity: 1, scale: 1 }}
                    animate={{ top: '20%', opacity: 0, scale: 1.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {drop.isClean ? '✅ +10' : '❌ -5'}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}

        {gameState === 'ended' && (
          <motion.div
            className="text-center mt-8"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-4 border-sky-200">
              <p className="text-6xl mb-4">🏆</p>
              <h2 className={`font-display text-3xl mb-2 ${getResultMessage().color}`}>
                {getResultMessage().text}
              </h2>
              <p className="font-display text-5xl text-sky-700 mb-4">{score}</p>
              <p className="font-body text-muted-foreground mb-6">points</p>
              <Button
                onClick={startGame}
                className="bg-gradient-to-r from-sky-400 to-blue-500 text-white font-display text-xl 
                  px-10 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
              >
                Play Again! 🔄
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </SceneryBackground>
  );
}