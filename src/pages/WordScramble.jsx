import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SceneryBackground from '@/components/shared/SceneryBackground';
import GameHeader from '@/components/shared/GameHeader';
import { Button } from '@/components/ui/button';

const WORDS = [
  { word: 'WATERSHED', hint: '🏔️💧 Where water flows' },
  { word: 'TRIBUTARY', hint: '🏞️ A small stream joining a river' },
  { word: 'RUNOFF', hint: '🌧️ Water that flows over land' },
  { word: 'RIDGE', hint: '⛰️ The top edge of a mountain' },
  { word: 'STREAM', hint: '💧 A small river' },
  { word: 'FOREST', hint: '🌲 Many trees together' },
  { word: 'VALLEY', hint: '🏞️ Low land between hills' },
  { word: 'RIVER', hint: '🏞️ A large flowing body of water' },
];

function scrambleWord(word) {
  const arr = word.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Make sure it's actually scrambled
  if (arr.join('') === word) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export default function WordScramble() {
  const [wordIndex, setWordIndex] = useState(0);
  const [scrambled, setScrambled] = useState([]);
  const [selected, setSelected] = useState([]);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [showWrong, setShowWrong] = useState(false);

  const currentWord = WORDS[wordIndex];

  const initWord = useCallback(() => {
    const s = scrambleWord(WORDS[wordIndex].word);
    setScrambled(s.map((letter, i) => ({ letter, id: i, used: false })));
    setSelected([]);
    setSolved(false);
    setShowWrong(false);
  }, [wordIndex]);

  useEffect(() => {
    initWord();
  }, [initWord]);

  const selectLetter = (tile) => {
    if (tile.used || solved) return;

    const newSelected = [...selected, tile];
    setSelected(newSelected);
    setScrambled(prev => prev.map(t => t.id === tile.id ? { ...t, used: true } : t));

    // Check if complete
    if (newSelected.length === currentWord.word.length) {
      const attempt = newSelected.map(t => t.letter).join('');
      if (attempt === currentWord.word) {
        setSolved(true);
        setScore(s => s + 1);
        setTimeout(() => {
          if (wordIndex < WORDS.length - 1) {
            setWordIndex(i => i + 1);
          } else {
            setGameOver(true);
          }
        }, 1500);
      } else {
        setShowWrong(true);
        setTimeout(() => {
          initWord();
        }, 800);
      }
    }
  };

  const removeLetter = (index) => {
    if (solved) return;
    const tile = selected[index];
    setSelected(prev => prev.filter((_, i) => i !== index));
    setScrambled(prev => prev.map(t => t.id === tile.id ? { ...t, used: false } : t));
    setShowWrong(false);
  };

  const restart = () => {
    setWordIndex(0);
    setScore(0);
    setGameOver(false);
  };

  if (gameOver) {
    return (
      <SceneryBackground variant="minimal">
        <GameHeader title="🔤 Word Scramble" />
        <div className="px-4 pb-8 max-w-lg mx-auto">
          <motion.div
            className="mt-8 text-center"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-4 border-purple-200">
              <p className="text-6xl mb-4">🎓</p>
              <h2 className="font-display text-3xl text-purple-600 mb-2">
                {score >= 6 ? 'Word Master!' : score >= 4 ? 'Nice Job!' : 'Keep Trying!'}
              </h2>
              <p className="font-display text-5xl text-purple-500 mb-1">
                {score}/{WORDS.length}
              </p>
              <p className="font-body text-muted-foreground mb-6">words solved</p>
              <Button
                onClick={restart}
                className="bg-gradient-to-r from-purple-400 to-violet-600 text-white font-display text-xl 
                  px-10 py-6 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
              >
                Play Again! 🔄
              </Button>
            </div>
          </motion.div>
        </div>
      </SceneryBackground>
    );
  }

  return (
    <SceneryBackground variant="minimal">
      <GameHeader title="🔤 Word Scramble" />

      <div className="px-4 pb-8 max-w-lg mx-auto">
        {/* Progress */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-1">
            {WORDS.map((_, i) => (
              <div
                key={i}
                className={`w-6 h-2 rounded-full transition-colors ${
                  i < wordIndex ? 'bg-purple-400' :
                  i === wordIndex ? 'bg-purple-600' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
          <span className="font-display text-lg text-white drop-shadow">
            ⭐ {score}
          </span>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-purple-200">
          {/* Hint */}
          <div className="text-center mb-4">
            <p className="font-body font-semibold text-purple-600 text-lg">
              {currentWord.hint}
            </p>
          </div>

          {/* Answer slots */}
          <div className="flex justify-center gap-1.5 mb-6 flex-wrap">
            {currentWord.word.split('').map((_, i) => (
              <motion.button
                key={i}
                className={`w-10 h-12 md:w-12 md:h-14 rounded-xl border-3 flex items-center justify-center 
                  font-display text-xl transition-all
                  ${selected[i]
                    ? solved
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-700'
                      : showWrong
                        ? 'bg-red-100 border-red-400 text-red-700 animate-wiggle'
                        : 'bg-purple-100 border-purple-300 text-purple-700'
                    : 'bg-gray-50 border-gray-300 border-dashed'
                  }`}
                onClick={() => selected[i] && removeLetter(i)}
                whileTap={{ scale: 0.9 }}
              >
                {selected[i]?.letter || ''}
              </motion.button>
            ))}
          </div>

          {solved && (
            <motion.p
              className="text-center font-display text-2xl text-emerald-500 mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              🎉 Correct!
            </motion.p>
          )}

          {/* Scrambled letters */}
          <div className="flex justify-center gap-2 flex-wrap">
            {scrambled.map((tile) => (
              <motion.button
                key={tile.id}
                className={`w-11 h-13 md:w-13 md:h-15 rounded-xl font-display text-xl shadow-md
                  transition-all active:scale-90
                  ${tile.used
                    ? 'bg-gray-100 border-2 border-gray-200 text-gray-300'
                    : 'bg-gradient-to-br from-purple-400 to-violet-500 text-white border-2 border-purple-300 hover:from-purple-500 hover:to-violet-600 cursor-pointer'
                  }`}
                onClick={() => selectLetter(tile)}
                whileHover={!tile.used ? { scale: 1.1 } : {}}
                whileTap={!tile.used ? { scale: 0.9 } : {}}
                disabled={tile.used || solved}
              >
                {tile.letter}
              </motion.button>
            ))}
          </div>

          {/* Shuffle button */}
          <div className="text-center mt-4">
            <Button
              onClick={initWord}
              variant="ghost"
              className="font-body text-purple-500 hover:text-purple-700"
              disabled={solved}
            >
              🔀 Shuffle
            </Button>
          </div>
        </div>
      </div>
    </SceneryBackground>
  );
}