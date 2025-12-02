import React from 'react';
import { AppView } from '../types';
import { Waves, Compass, Sparkles, Moon, Sun, Mountain } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface NavigationProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-4 md:px-8 w-full max-w-7xl mx-auto border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-sm transition-colors duration-500">
      <div 
        className="flex items-center gap-4 cursor-pointer group" 
        onClick={() => onChangeView(AppView.HOME)}
      >
        <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2 rounded-lg shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300 flex-shrink-0">
          {theme === 'dark' ? (
             <Waves className="text-white w-6 h-6" />
          ) : (
             <Mountain className="text-white w-6 h-6" />
          )}
        </div>
        
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-lg md:text-xl font-bold tracking-tight text-slate-800 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-200 transition-colors">
              Fortune<span className="font-light text-cyan-600 dark:text-cyan-400">Waves</span>
            </span>
          </div>          
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* View Switcher */}
        <div className="flex bg-white/50 dark:bg-slate-800/80 backdrop-blur-md rounded-full p-1 border border-slate-200 dark:border-slate-700/50 shadow-lg">
          <button
            onClick={() => onChangeView(AppView.HOME)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
              currentView === AppView.HOME 
                ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white shadow-md' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Reveal
          </button>
          <button
            onClick={() => onChangeView(AppView.EXPLORE)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
              currentView === AppView.EXPLORE 
                ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white shadow-md' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Compass size={14} />
            Explore
          </button>
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white/50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 text-slate-600 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-lg"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} className="text-slate-600" />}
        </button>
      </div>
    </nav>
  );
};