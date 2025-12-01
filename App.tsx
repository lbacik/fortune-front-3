import React, { useState, useEffect, useCallback } from 'react';
import { WaveBackground } from './components/WaveBackground';
import { FortuneCard } from './components/FortuneCard';
import { Navigation } from './components/Navigation';
import { FileBrowser } from './components/FileBrowser';
import { AppView, Fortune } from './types';
import { fortuneService } from './services/fortuneService';
import { Sparkles, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [jumpLocation, setJumpLocation] = useState<{path: string, index: number} | null>(null);
  
  // Home View State
  const [currentFortune, setCurrentFortune] = useState<Fortune | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const fetchRandomFortune = useCallback(async () => {
    setIsLoading(true);
    try {
      const fortune = await fortuneService.getRandomFortune();
      setCurrentFortune(fortune);
    } catch (error) {
      console.error("Failed to fetch fortune", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    if (view === AppView.HOME && !currentFortune) {
      fetchRandomFortune();
    }
  }, [view, currentFortune, fetchRandomFortune]);

  const handleNavigateToFile = (path: string, index: number) => {
    setJumpLocation({ path, index });
    setView(AppView.EXPLORE);
    // Smooth scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-slate-100 overflow-hidden flex flex-col font-sans">
      
      <WaveBackground />
      <Navigation currentView={view} onChangeView={setView} />

      <main className="flex-grow relative z-10 flex flex-col items-center w-full max-w-7xl mx-auto px-4 md:px-6 pt-8 pb-32">
        
        {view === AppView.HOME && (
          <div className="w-full h-full flex flex-col items-center justify-center min-h-[60vh] gap-12 animate-in fade-in zoom-in duration-700">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-900/30 border border-cyan-500/20 text-cyan-300 text-xs font-bold tracking-widest uppercase mb-4 shadow-lg shadow-cyan-900/20">
                <Sparkles size={12} />
                <span>Unix Fortune Database</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-50 to-slate-400 drop-shadow-sm pb-2">
                Your Digital Oracle
              </h1>
              <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-lg mx-auto">
                Tap into the classic wisdom of the Unix archives. Let the waves guide you to your quote of the day.
              </p>
            </div>

            <div className="w-full">
              {currentFortune && (
                <FortuneCard 
                  fortune={currentFortune} 
                  isLoading={isLoading} 
                  onRefresh={fetchRandomFortune} 
                  onNavigateToFile={handleNavigateToFile}
                />
              )}
            </div>

            <button
              onClick={fetchRandomFortune}
              disabled={isLoading}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full font-semibold text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden ring-1 ring-white/10"
            >
               <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
               <span className="relative flex items-center gap-3 tracking-wide">
                 <RefreshCw size={20} className={isLoading ? "animate-spin" : ""} />
                 {isLoading ? "Consulting..." : "Reveal Another"}
               </span>
            </button>
          </div>
        )}

        {view === AppView.EXPLORE && (
          <div className="w-full">
            <div className="mb-8 text-center md:text-left border-b border-slate-700/50 pb-6">
              <h2 className="text-3xl font-serif text-white mb-2">Archive Explorer</h2>
              <p className="text-slate-400">Navigate the complete fortune directory structure.</p>
            </div>
            <FileBrowser jumpTo={jumpLocation} />
          </div>
        )}

      </main>

      <footer className="relative z-10 w-full text-center py-8 text-slate-500 text-xs tracking-wider uppercase">
        <p>Fortune Waves • <a href="https://fortune.luka.sh" className="hover:text-cyan-400 transition-colors">Luka.sh</a> • Unix Wisdom</p>
      </footer>
    </div>
  );
};

export default App;