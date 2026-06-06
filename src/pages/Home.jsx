import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SceneryBackground from '@/components/shared/SceneryBackground';
import { Droplets, Bug, CloudRain, Puzzle, HelpCircle } from 'lucide-react';

const games = [
  {
    title: 'Build Your Watershed',
    icon: Droplets,
    path: '/build',
    color: 'from-sky-400 to-blue-500',
    emoji: '🏔️',
    delay: 0.1,
  },
  {
    title: 'Pollution Catcher',
    icon: Bug,
    path: '/pollution',
    color: 'from-emerald-400 to-green-600',
    emoji: '💧',
    delay: 0.2,
  },
  {
    title: 'Flood or No Flood?',
    icon: CloudRain,
    path: '/flood',
    color: 'from-amber-400 to-orange-500',
    emoji: '🌊',
    delay: 0.3,
  },
  {
    title: 'Word Scramble',
    icon: Puzzle,
    path: '/scramble',
    color: 'from-purple-400 to-violet-600',
    emoji: '🔤',
    delay: 0.4,
  },
  {
    title: 'Watershed Quiz',
    icon: HelpCircle,
    path: '/quiz',
    color: 'from-rose-400 to-pink-600',
    emoji: '🧠',
    delay: 0.5,
  },
  {
    title: 'Watershed Resources',
    path: 'https://watershed.classresources.info',
    color: 'from-teal-400 to-cyan-600',
    emoji: '📄',
    delay: 0.6,
    external: true,
  },
];

export default function Home() {
  return (
    <SceneryBackground>
      <div className="min-h-screen flex flex-col items-center px-4 pb-8">
        {/* Logo / Title */}
        <motion.div
          className="mt-8 mb-6 text-center"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
        >
          <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-3xl px-8 py-4 shadow-xl border-4 border-sky-300">
            <span className="text-4xl">🏔️</span>
            <div>
              <h1 className="font-display text-3xl md:text-5xl text-sky-700 leading-tight">
                Watershed
              </h1>
              <h2 className="font-display text-2xl md:text-4xl text-emerald-600 -mt-1">
                Adventure
              </h2>
            </div>
            <span className="text-4xl">💧</span>
          </div>
          <p className="font-body text-base text-white/90 mt-3 drop-shadow">
            Explore, play & learn about watersheds!
          </p>
        </motion.div>

        {/* Game Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-3xl">
          {games.map((game) => (
            <motion.div
              key={game.path}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: game.delay, duration: 0.5, type: 'spring' }}
            >
              {game.external ? (
                <a href={game.path} target="_blank" rel="noopener noreferrer" className="block group">
                  <div className={`bg-gradient-to-br ${game.color} rounded-2xl p-5 shadow-lg 
                    hover:shadow-xl transition-all duration-300 hover:scale-105 
                    border-4 border-white/30 cursor-pointer`}>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{game.emoji}</span>
                      <h3 className="font-display text-lg md:text-xl text-white leading-tight">{game.title}</h3>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <div className="bg-white/30 rounded-full px-4 py-1.5 text-white font-body font-semibold text-sm group-hover:bg-white/50 transition-colors">
                        Open →
                      </div>
                    </div>
                  </div>
                </a>
              ) : (
                <Link to={game.path} className="block group">
                  <div className={`bg-gradient-to-br ${game.color} rounded-2xl p-5 shadow-lg 
                    hover:shadow-xl transition-all duration-300 hover:scale-105 
                    border-4 border-white/30 cursor-pointer`}>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{game.emoji}</span>
                      <h3 className="font-display text-lg md:text-xl text-white leading-tight">{game.title}</h3>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <div className="bg-white/30 rounded-full px-4 py-1.5 text-white font-body font-semibold text-sm group-hover:bg-white/50 transition-colors">
                        Play →
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Small Nordic village illustration */}
        <motion.div
          className="mt-8 flex items-end gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {/* Houses */}
          {[
            { w: 'w-10', h: 'h-12', roof: 'border-red-700', wall: 'bg-red-800' },
            { w: 'w-14', h: 'h-16', roof: 'border-amber-700', wall: 'bg-amber-800' },
            { w: 'w-10', h: 'h-10', roof: 'border-red-600', wall: 'bg-red-700' },
          ].map((house, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className={`w-0 h-0 border-l-[20px] border-r-[20px] border-b-[16px] border-l-transparent border-r-transparent ${house.roof}`} />
              <div className={`${house.w} ${house.h} ${house.wall} rounded-b-sm relative`}>
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-4 bg-amber-200 rounded-t-sm" />
                <div className="absolute top-2 left-1 w-2 h-2 bg-amber-200" />
                <div className="absolute top-2 right-1 w-2 h-2 bg-amber-200" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </SceneryBackground>
  );
}