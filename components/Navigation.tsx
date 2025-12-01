import React from 'react';
import { AppView } from '../types';
import { Waves, Compass } from 'lucide-react';

interface NavigationProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-6 md:px-12 w-full max-w-7xl mx-auto">
      <div 
        className="flex items-center gap-2 cursor-pointer group" 
        onClick={() => onChangeView(AppView.HOME)}
      >
        <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2 rounded-lg shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
          <Waves className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white hidden md:block group-hover:text-cyan-200 transition-colors">
          Fortune<span className="font-light text-cyan-400">Waves</span>
        </span>
      </div>

      <div className="flex bg-slate-800/50 backdrop-blur-md rounded-full p-1 border border-slate-700/50">
        <button
          onClick={() => onChangeView(AppView.HOME)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            currentView === AppView.HOME 
              ? 'bg-slate-700 text-white shadow-md' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Reveal
        </button>
        <button
          onClick={() => onChangeView(AppView.EXPLORE)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
            currentView === AppView.EXPLORE 
              ? 'bg-slate-700 text-white shadow-md' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass size={14} />
          Explore
        </button>
      </div>
    </nav>
  );
};