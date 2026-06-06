import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SceneryBackground from '@/components/shared/SceneryBackground';
import GameHeader from '@/components/shared/GameHeader';
import { Button } from '@/components/ui/button';

const QUESTIONS = [
  {
    question: 'What is a watershed?',
    emoji: '🏔️💧',
    options: [
      'A shed full of water',
      'An area where all water drains to one place',
      'A type of waterfall',
      'A big swimming pool',
    ],
    correct: 1,
  },
  {
    question: 'What helps prevent flooding?',
    emoji: '🌲🛡️',
    options: [
      'More buildings',
      'Removing all trees',
      'Trees and plants',
      'Paving everything',
    ],
    correct: 2,
  },
  {
    question: 'Where does rainwater go?',
    emoji: '🌧️➡️',
    options: [
      'It disappears',
      'It flows downhill into streams and rivers',
      'It stays in one spot forever',
      'It goes up into space',
    ],
    correct: 1,
  },
  {
    question: 'What is a tributary?',
    emoji: '🏞️🔀',
    options: [
      'A type of boat',
      'A big lake',
      'A smaller stream that flows into a larger river',
      'A waterfall',
    ],
    correct: 2,
  },
  {
    question: 'What is runoff?',
    emoji: '💧🏃',
    options: [
      'Running with water',
      'Water that flows over land instead of soaking in',
      'A type of fish',
      'Water that evaporates',
    ],
    correct: 1,
  },
];

export default function WatershedQuiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const question = QUESTIONS[currentQ];

  const handleAnswer = (optionIndex) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === question.correct) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(q => q + 1);
        setSelected(null);
      } else {
        setGameOver(true);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setGameOver(false);
  };

  const getResultData = () => {
    if (score === 5) return { emoji: '🏆', title: 'Watershed Genius!', msg: 'Perfect score! You know everything!' };
    if (score >= 3) return { emoji: '🌟', title: 'Great Job!', msg: 'You really know your watersheds!' };
    if (score >= 1) return { emoji: '👍', title: 'Good Try!', msg: 'Keep learning about watersheds!' };
    return { emoji: '💪', title: 'Keep Going!', msg: 'Try again to learn more!' };
  };

  if (gameOver) {
    const result = getResultData();
    return (
      <SceneryBackground variant="minimal">
        <GameHeader title="🧠 Watershed Quiz" />
        <div className="px-4 pb-8 max-w-lg mx-auto">
          <motion.div
            className="mt-8 text-center"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-4 border-pink-200">
              <p className="text-6xl mb-4">{result.emoji}</p>
              <h2 className="font-display text-3xl text-pink-600 mb-2">
                {result.title}
              </h2>
              <p className="font-display text-5xl text-pink-500 mb-1">
                {score}/{QUESTIONS.length}
              </p>
              <p className="font-body text-muted-foreground mb-2">{result.msg}</p>
              <div className="flex justify-center gap-1 mb-6">
                {QUESTIONS.map((_, i) => (
                  <span key={i} className="text-2xl">
                    {i < score ? '⭐' : '☆'}
                  </span>
                ))}
              </div>
              <Button
                onClick={restart}
                className="bg-gradient-to-r from-rose-400 to-pink-600 text-white font-display text-xl 
                  px-10 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
              >
                Try Again! 🔄
              </Button>
            </div>
          </motion.div>
        </div>
      </SceneryBackground>
    );
  }

  return (
    <SceneryBackground variant="minimal">
      <GameHeader title="🧠 Watershed Quiz" />

      <div className="px-4 pb-8 max-w-lg mx-auto">
        {/* Progress */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-1">
            {QUESTIONS.map((_, i) => (
              <div
                key={i}
                className={`w-8 h-2 rounded-full transition-colors ${
                  i < currentQ ? 'bg-pink-400' :
                  i === currentQ ? 'bg-pink-600' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
          <span className="font-display text-lg text-white drop-shadow">
            ⭐ {score}/{QUESTIONS.length}
          </span>
        </div>

        <motion.div
          key={currentQ}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring' }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-pink-200">
            {/* Question */}
            <div className="text-center mb-6">
              <p className="text-5xl mb-3">{question.emoji}</p>
              <h2 className="font-display text-xl md:text-2xl text-pink-700">
                {question.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, i) => {
                let classes = 'bg-white border-2 border-pink-200 text-foreground hover:bg-pink-50 hover:border-pink-300';
                
                if (selected !== null) {
                  if (i === question.correct) {
                    classes = 'bg-emerald-100 border-2 border-emerald-400 text-emerald-800';
                  } else if (i === selected && i !== question.correct) {
                    classes = 'bg-red-100 border-2 border-red-400 text-red-800';
                  } else {
                    classes = 'bg-gray-50 border-2 border-gray-200 text-gray-400';
                  }
                }

                return (
                  <motion.button
                    key={i}
                    className={`w-full p-4 rounded-2xl font-body font-semibold text-left transition-all 
                      text-sm md:text-base ${classes}`}
                    onClick={() => handleAnswer(i)}
                    disabled={selected !== null}
                    whileHover={selected === null ? { scale: 1.02 } : {}}
                    whileTap={selected === null ? { scale: 0.98 } : {}}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-display shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Feedback */}
            {selected !== null && (
              <motion.p
                className={`text-center font-display text-2xl mt-4 ${
                  selected === question.correct ? 'text-emerald-500' : 'text-red-500'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
              >
                {selected === question.correct ? '🎉 Right!' : '😅 Nope!'}
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </SceneryBackground>
  );
}