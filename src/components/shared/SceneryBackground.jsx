import React, { useMemo } from 'react';

export default function SceneryBackground({ children, variant = 'full' }) {
  const snowflakes = useMemo(() => 
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      size: 4 + Math.random() * 6,
    })), []
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-sky-300 via-sky-200 to-emerald-200">
      {/* Sun */}
      <div className="absolute top-8 right-12 w-20 h-20 rounded-full bg-yellow-300 shadow-[0_0_60px_20px_rgba(253,224,71,0.4)]" />
      
      {/* Mountains */}
      {variant === 'full' && (
        <div className="absolute bottom-0 left-0 right-0">
          {/* Far mountain */}
          <svg viewBox="0 0 1200 300" className="absolute bottom-32 w-full" preserveAspectRatio="none">
            <polygon points="0,300 200,60 400,300" fill="#94a3b8" />
            <polygon points="200,60 240,120 160,120" fill="white" opacity="0.8" />
            <polygon points="300,300 550,40 800,300" fill="#8494a7" />
            <polygon points="550,40 600,110 500,110" fill="white" opacity="0.8" />
            <polygon points="700,300 950,70 1200,300" fill="#90a0b4" />
            <polygon points="950,70 990,130 910,130" fill="white" opacity="0.8" />
          </svg>
          {/* Pine trees */}
          <svg viewBox="0 0 1200 200" className="absolute bottom-20 w-full" preserveAspectRatio="none">
            {[80, 160, 320, 480, 600, 750, 900, 1020, 1120].map((x, i) => (
              <g key={i}>
                <polygon points={`${x},200 ${x+20},80 ${x+40},200`} fill={i % 2 === 0 ? '#166534' : '#15803d'} />
                <rect x={x+16} y={200} width={8} height={15} fill="#78350f" />
              </g>
            ))}
          </svg>
          {/* Ground */}
          <div className="h-24 bg-gradient-to-t from-emerald-600 to-emerald-500 relative">
            <div className="absolute top-0 left-0 right-0 h-4 bg-emerald-400 rounded-t-[50%]" />
          </div>
        </div>
      )}

      {/* Snowflakes */}
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="absolute rounded-full bg-white/70 animate-snowfall pointer-events-none"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}