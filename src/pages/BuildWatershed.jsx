import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SceneryBackground from '@/components/shared/SceneryBackground';
import GameHeader from '@/components/shared/GameHeader';
import { Button } from '@/components/ui/button';

const TILES = [
  { id: 'glacier',  emoji: '🏔️', label: 'Glacier',  height: 6, desc: 'Melting snow — lots of water!' },
  { id: 'mountain', emoji: '⛰️', label: 'Mountain', height: 5, desc: 'High peak, water runs off fast' },
  { id: 'hill',     emoji: '🌄', label: 'Hill',     height: 3, desc: 'Gentle slope' },
  { id: 'forest',   emoji: '🌲', label: 'Forest',   height: 2, desc: 'Slows & absorbs runoff' },
  { id: 'wetland',  emoji: '🌿', label: 'Wetland',  height: 1, desc: 'Natural sponge' },
  { id: 'farm',     emoji: '🌾', label: 'Farm',     height: 2, desc: 'Can cause fertilizer runoff' },
  { id: 'lake',     emoji: '🔵', label: 'Lake',     height: 0, desc: 'Collects water' },
  { id: 'village',  emoji: '🏠', label: 'Village',  height: 1, desc: 'Needs clean, calm water!' },
];

const COLS = 7;

// For each cell, find which neighbour the water flows to (lowest adjacent)
function getFlowDirections(cells) {
  // cells: array of length COLS, each null or tile
  // returns array of 'left'|'right'|'down'|null per cell
  const h = (i) => (cells[i] ? cells[i].height : 0);
  return cells.map((cell, i) => {
    const current = h(i);
    const left  = i > 0       ? h(i - 1) : Infinity;
    const right = i < COLS-1  ? h(i + 1) : Infinity;
    if (left < current && left <= right) return 'left';
    if (right < current) return 'right';
    if (current > 0) return 'down'; // lowest point, collects
    return null;
  });
}

// Count how much water "arrives" at each cell via flow chains
function getWaterAccumulation(cells) {
  const flows = getFlowDirections(cells);
  // Each cell starts with 1 unit of water from rain
  const water = Array(COLS).fill(1);
  // Propagate: left to right first pass, then right to left
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < COLS; i++) {
      if (flows[i] === 'right' && i < COLS - 1) {
        water[i + 1] += water[i] * 0.8;
      }
    }
    for (let i = COLS - 1; i >= 0; i--) {
      if (flows[i] === 'left' && i > 0) {
        water[i - 1] += water[i] * 0.8;
      }
    }
  }
  return water;
}

export default function BuildWatershed() {
  const [cells, setCells] = useState(Array(COLS).fill(null));
  const [selected, setSelected] = useState(null);
  const [phase, setPhase] = useState('build'); // build | rain | result
  const [waterLevel, setWaterLevel] = useState(Array(COLS).fill(0));
  const [hovered, setHovered] = useState(null);
  const timerRef = useRef(null);

  const selectTile = (tile) => setSelected(prev => prev?.id === tile.id ? null : tile);

  const placeOrRemove = (colIdx) => {
    if (phase !== 'build') return;
    setCells(prev => {
      const next = [...prev];
      // If same tile placed, remove it; else place new
      next[colIdx] = (next[colIdx]?.id === selected?.id) ? null : (selected || null);
      if (!selected) next[colIdx] = null; // tap to remove if nothing selected
      return next;
    });
  };

  const startRain = () => {
    if (phase !== 'build') return;
    const accum = getWaterAccumulation(cells);
    setPhase('rain');
    // Animate water rising over 2s then show result
    let step = 0;
    const steps = 20;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      setWaterLevel(accum.map(w => w * progress));
      if (step >= steps) {
        clearInterval(interval);
        setPhase('result');
      }
    }, 100);
  };

  const reset = () => {
    setCells(Array(COLS).fill(null));
    setWaterLevel(Array(COLS).fill(0));
    setPhase('build');
    setSelected(null);
  };

  const flows = getFlowDirections(cells);
  const accumulation = getWaterAccumulation(cells);

  // Find if any village is flooded (water > 3)
  const floodedVillages = cells.map((c, i) => c?.id === 'village' && accumulation[i] > 3);
  const hasFlood = floodedVillages.some(Boolean);
  const hasVillage = cells.some(c => c?.id === 'village');

  // Heights for visual bar chart
  const maxH = 6;

  return (
    <SceneryBackground variant="minimal">
      <GameHeader title="🏔️ Build Your Watershed" />

      <div className="px-3 pb-6 max-w-xl mx-auto flex flex-col gap-3">

        {/* === TILE PALETTE === */}
        <div className="bg-white/90 rounded-2xl p-3 shadow-lg border-4 border-sky-200">
          <p className="font-body text-xs font-semibold text-sky-600 text-center mb-2">
            {selected ? `Placing: ${selected.emoji} ${selected.label} — tap grid to place` : 'Tap a piece to select it'}
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {TILES.map(tile => (
              <button
                key={tile.id}
                onClick={() => selectTile(tile)}
                onMouseEnter={() => setHovered(tile)}
                onMouseLeave={() => setHovered(null)}
                className={`flex flex-col items-center rounded-xl px-2 py-1.5 border-2 transition-all select-none
                  ${selected?.id === tile.id
                    ? 'border-sky-500 bg-sky-100 shadow-md scale-105'
                    : 'border-sky-200 bg-white hover:bg-sky-50 hover:scale-105'
                  }`}
              >
                <span className="text-2xl leading-none">{tile.emoji}</span>
                <span className="text-[9px] font-bold text-sky-700 mt-0.5">{tile.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence>
            {hovered && (
              <motion.p
                className="text-center text-xs text-sky-700 bg-sky-50 rounded-lg px-2 py-1 mt-2"
                initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              >
                {hovered.emoji} {hovered.desc}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* === LANDSCAPE + WATER GRID === */}
        <div className="bg-gradient-to-b from-sky-100 to-emerald-100 rounded-2xl p-3 border-4 border-emerald-200 shadow-xl">

          {/* Rain animation overlay */}
          {phase === 'rain' && (
            <div className="relative h-4 mb-1 overflow-hidden">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-0.5 h-3 bg-blue-400/80 rounded-full"
                  style={{ left: `${(i / 20) * 100}%` }}
                  animate={{ y: ['-100%', '300%'] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.05, ease: 'linear' }}
                />
              ))}
            </div>
          )}

          {/* Tile row + terrain bars */}
          <div className="flex items-end gap-1 justify-center" style={{ height: 140 }}>
            {cells.map((cell, i) => {
              const tileH = cell ? cell.height : 0;
              const barH = (tileH / maxH) * 100; // percentage
              const waterH = phase !== 'build' ? Math.min((waterLevel[i] / 8) * 60, 55) : 0;
              const isFlooded = phase === 'result' && cell?.id === 'village' && accumulation[i] > 3;
              const isProtected = phase === 'result' && cell?.id === 'village' && accumulation[i] <= 3;

              return (
                <div
                  key={i}
                  className="flex flex-col items-center flex-1 cursor-pointer"
                  onClick={() => placeOrRemove(i)}
                  style={{ height: '100%', justifyContent: 'flex-end' }}
                >
                  {/* Flow arrow */}
                  {phase !== 'build' && flows[i] && (
                    <div className="text-blue-500 text-xs mb-0.5 font-bold">
                      {flows[i] === 'left' ? '←' : flows[i] === 'right' ? '→' : '↓'}
                    </div>
                  )}

                  {/* Tile + bar container */}
                  <div className="relative w-full flex flex-col items-center justify-end" style={{ height: '85%' }}>
                    {/* Terrain bar */}
                    {tileH > 0 && (
                      <div
                        className="w-full rounded-t-lg opacity-50"
                        style={{
                          height: `${barH}%`,
                          background: tileH >= 5 ? '#94a3b8' : tileH >= 3 ? '#86efac' : '#bbf7d0',
                        }}
                      />
                    )}

                    {/* Water level */}
                    {waterH > 0 && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 rounded-b-lg"
                        style={{ background: isFlooded ? 'rgba(239,68,68,0.5)' : 'rgba(59,130,246,0.4)' }}
                        initial={{ height: 0 }}
                        animate={{ height: waterH }}
                        transition={{ duration: 0.3 }}
                      />
                    )}

                    {/* Tile emoji */}
                    <div className={`absolute bottom-0 left-0 right-0 flex items-center justify-center pb-0.5
                      ${isFlooded ? 'animate-bounce' : ''}`}
                    >
                      {cell ? (
                        <span className="text-2xl leading-none drop-shadow">{cell.emoji}</span>
                      ) : (
                        <span className={`text-xl text-gray-300 ${selected ? 'opacity-100' : 'opacity-40'}`}>＋</span>
                      )}
                    </div>
                  </div>

                  {/* Flood/safe badge */}
                  {isFlooded && <span className="text-[10px] font-bold text-red-600">FLOOD!</span>}
                  {isProtected && <span className="text-[10px] font-bold text-emerald-600">SAFE ✓</span>}
                </div>
              );
            })}
          </div>

          {/* Ground */}
          <div className="h-2.5 bg-gradient-to-r from-emerald-700 via-emerald-500 to-emerald-700 rounded-full mt-1" />

          {/* Elevation hint */}
          <div className="flex items-center justify-between mt-1.5 px-1">
            <span className="text-[9px] font-body text-sky-600">← Tap column to place/remove</span>
            <span className="text-[9px] font-body text-sky-500">Bar height = elevation</span>
          </div>
        </div>

        {/* === RESULT BANNER === */}
        <AnimatePresence>
          {phase === 'result' && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`rounded-2xl p-4 border-4 text-center ${
                !hasVillage
                  ? 'bg-sky-50 border-sky-300'
                  : hasFlood
                  ? 'bg-red-50 border-red-400'
                  : 'bg-emerald-50 border-emerald-400'
              }`}
            >
              {!hasVillage ? (
                <>
                  <p className="font-display text-xl text-sky-700">💧 Water flows!</p>
                  <p className="font-body text-sm text-sky-600">Add a 🏠 Village to see if it floods.</p>
                </>
              ) : hasFlood ? (
                <>
                  <p className="font-display text-xl text-red-600">🌊 Flood Alert!</p>
                  <p className="font-body text-sm text-red-500">Too much water reached the village. Try adding 🌲 forests or 🌿 wetlands upstream to absorb the flow!</p>
                </>
              ) : (
                <>
                  <p className="font-display text-xl text-emerald-600">✅ Village is Safe!</p>
                  <p className="font-body text-sm text-emerald-500">Great watershed design! The water is well managed.</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* === BUTTONS === */}
        <div className="flex gap-3 justify-center">
          {phase === 'build' ? (
            <>
              <Button
                onClick={startRain}
                disabled={cells.every(c => !c)}
                className="bg-gradient-to-r from-sky-400 to-blue-600 text-white font-display text-lg
                  px-8 py-5 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
              >
                🌧️ Make it Rain!
              </Button>
              <Button
                onClick={reset}
                variant="outline"
                className="font-display text-lg px-5 py-5 rounded-2xl shadow-md border-4 border-sky-200 hover:scale-105 transition-transform"
              >
                🗑️ Clear
              </Button>
            </>
          ) : phase === 'result' ? (
            <Button
              onClick={reset}
              className="bg-gradient-to-r from-emerald-400 to-green-600 text-white font-display text-lg
                px-8 py-5 rounded-2xl shadow-lg border-4 border-white/30 hover:scale-105 transition-transform"
            >
              🔄 Try Again
            </Button>
          ) : (
            <div className="font-display text-white text-lg drop-shadow animate-pulse">
              🌧️ Raining…
            </div>
          )}
        </div>

      </div>
    </SceneryBackground>
  );
}