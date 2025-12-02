import React from 'react';
import { AppView } from '../types';
import { Waves, Compass, Sparkles } from 'lucide-react';

interface NavigationProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-4 md:px-8 w-full max-w-7xl mx-auto border-b border-slate-800/50 backdrop-blur-sm">
      <div 
        className="flex items-center gap-4 cursor-pointer group" 
        onClick={() => onChangeView(AppView.HOME)}
      >
        <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2 rounded-lg shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300 flex-shrink-0">
          <Waves className="text-white w-6 h-6" />
        </div>
        
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-cyan-200 transition-colors">
              Fortune<span className="font-light text-cyan-400">Waves</span>
            </span>
            <span className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-900/30 border border-cyan-500/20 text-cyan-300 text-[10px] font-bold tracking-widest uppercase shadow-sm">
              <Sparkles size={8} />
              <span>Oracle</span>
            </span>
          </div>
          
          <div className="hidden lg:flex flex-row items-center gap-2">
             <h1 className="text-sm font-serif text-slate-200">Your Digital Oracle</h1>
             <span className="text-slate-600 text-xs">•</span>
             <p className="text-xs text-slate-400 truncate max-w-[250px]">
               Tap into the classic wisdom of the Unix archives.
             </p>
          </div>
        </div>
      </div>

      <div className="flex bg-slate-800/80 backdrop-blur-md rounded-full p-1 border border-slate-700/50 shadow-lg">
        <button
          onClick={() => onChangeView(AppView.HOME)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
            currentView === AppView.HOME 
              ? 'bg-slate-700 text-white shadow-md' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Reveal
        </button>
        <button
          onClick={() => onChangeView(AppView.EXPLORE)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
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