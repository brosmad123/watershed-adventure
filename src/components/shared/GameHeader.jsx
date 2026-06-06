import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GameHeader({ title, showBack = true }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      {showBack ? (
        <Link to="/">
          <Button variant="ghost" size="icon" className="bg-white/80 hover:bg-white rounded-full shadow-md w-12 h-12">
            <ArrowLeft className="w-6 h-6 text-sky-700" />
          </Button>
        </Link>
      ) : <div className="w-12" />}
      
      <h1 className="font-display text-2xl md:text-3xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] text-center">
        {title}
      </h1>
      
      <Link to="/">
        <Button variant="ghost" size="icon" className="bg-white/80 hover:bg-white rounded-full shadow-md w-12 h-12">
          <Home className="w-6 h-6 text-sky-700" />
        </Button>
      </Link>
    </div>
  );
}