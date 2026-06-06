import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SceneryBackground from '@/components/shared/SceneryBackground';
import GameHeader from '@/components/shared/GameHeader';
import { Button } from '@/components/ui/button';

const SCENARIOS = [
  {
    id: 1,
    scene: ['🏔️', '🌲', '🌲', '🏞️', '🌲', '🏠'],
    description: 'Lots of trees protect the village',
    answer: false,
    explanation: 'Trees slow down water! The village is safe. 🌲',
  },
  {
    id: 2,
    scene: ['🏔️', '🏔️', '⛰️', '🏞️', '🏠', '🏠'],
    description: 'Mountains and no trees near the village',
    answer: true,
    explanation: 'No trees to slow the water — flood risk! 🌊',
  },
  {
    id: 3,
    scene: ['⛰️', '🌲', '💧', '🌲', '💧', '🏠'],
    description: 'Lakes absorb extra water near the village',
    answer: false,
    explanation: 'Lakes and trees absorb the water. Safe! 💧',
  },
  {
    id: 4,
    scene: ['🏔️', '🏔️', '🏔️', '🏞️', '🏞️', '🏠'],
    description: 'Big mountains, lots of river, no trees',
    answer: true,
    explanation: 'Too much water flowing with nothing to stop it! 🌊',
  },
  {
    id: 5,
    scene: ['⛰️', '🌲', '🌲', '🌲', '💧', '🏠'],
    description: 'Small hill with forest and a lake',
    answer: false,
    explanation: 'The forest and lake protect the village! ✅',
  },
];

export default function FloodQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null); // null, 'correct', 'wrong'
  const [gameOver, setGameOver] = useState(false);

  const current = SCENARIOS[currentIndex];

  const handleAnswer = (userSaysFlood) => {
    const isCorrect = userSaysFlood === current.answer;
    setAnswered(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore(s => s + 1);

    setTimeout(() => {
      if (currentIndex < SCENARIOS.length - 1) {
        setCurrentIndex(i => i + 1);
        setAnswered(null);
      } else {
        setGameOver(true);
      }
    }, 2000);
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswered(null);
    setGameOver(false);
  };

  return (
    <SceneryBackground variant="minimal">
      <GameHeader title="🌊 Flood or No Flood?" />

      <div className="px-4 pb-8 max-w-lg mx-auto">
        {!gameOver ? (
          <motion.div
            key={currentIndex}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="mt-4"
          >
            {/* Progress */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-1">
                {SCENARIOS.map((_, i) => (
                  <div
                    key={i}
                    className={`w-8 h-2 rounded-full transition-colors ${
                      i < currentIndex ? 'bg-emerald-400' :
                      i === currentIndex ? 'bg-sky-400' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <span className="font-display text-lg text-white drop-shadow">
                ⭐ {score}/{SCENARIOS.length}
              </span>
            </div>

            {/* Scene card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-sky-200">
              {/* Landscape display */}
              <div className="bg-gradient-to-b from-sky-100 to-emerald-100 rounded-2xl p-4 mb-4">
                <div className="flex justify-center gap-1">
                  {current.scene.map((piece, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-sky-200"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="text-2xl">{piece}</span>
                    </motion.div>
                  ))}
                </div>
                <p className="text-center font-body font-semibold text-sky-700 mt-3 text-sm">
                  {current.description}
                </p>
              </div>

              <p className="font-display text-xl text-center text-sky-800 mb-4">
                Will the village flood? 🏠
              </p>

              {/* Answer buttons */}
              {!answered ? (
                <div className="flex gap-4 justify-center">
                  <Button
                    onClick={() => handleAnswer(true)}
                    className="bg-gradient-to-r from-red-400 to-red-600 text-white font-display text-xl 
                      px-8 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
                  >
                    🌊 Flood!
                  </Button>
                  <Button
                    onClick={() => handleAnswer(false)}
                    className="bg-gradient-to-r from-emerald-400 to-green-600 text-white font-display text-xl 
                      px-8 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
                  >
                    ✅ Safe!
                  </Button>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="text-center"
                >
                  <p className={`font-display text-3xl mb-2 ${
                    answered === 'correct' ? 'text-emerald-500' : 'text-red-500'
                  }`}>
                    {answered === 'correct' ? '🎉 Correct!' : '😅 Oops!'}
                  </p>
                  <p className="font-body text-sm text-sky-700">
                    {current.explanation}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="mt-8 text-center"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-4 border-sky-200">
              <p className="text-6xl mb-4">
                {score >= 4 ? '🏆' : score >= 2 ? '👍' : '💪'}
              </p>
              <h2 className="font-display text-3xl text-sky-700 mb-2">
                {score >= 4 ? 'Flood Expert!' : score >= 2 ? 'Good Work!' : 'Keep Learning!'}
              </h2>
              <p className="font-display text-5xl text-emerald-500 mb-1">
                {score}/{SCENARIOS.length}
              </p>
              <p className="font-body text-muted-foreground mb-6">correct answers</p>
              <Button
                onClick={restart}
                className="bg-gradient-to-r from-sky-400 to-blue-500 text-white font-display text-xl 
                  px-10 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
              >
                Try Again! 🔄
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </SceneryBackground>
  );
}