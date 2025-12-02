import React, { useState, useEffect, useCallback } from 'react';
import { WaveBackground } from './components/WaveBackground';
import { MountainBackground } from './components/MountainBackground';
import { FortuneCard } from './components/FortuneCard';
import { Navigation } from './components/Navigation';
import { FileBrowser } from './components/FileBrowser';
import { AppView, Fortune } from './types';
import { fortuneService } from './services/fortuneService';
import { RefreshCw } from 'lucide-react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

const AppContent: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [jumpLocation, setJumpLocation] = useState<{path: string, index: number} | null>(null);
  const { theme } = useTheme();
  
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

  const handleIndexChange = async (newIndex: number) => {
    if (!currentFortune?.file || newIndex < 1) return; 
    
    setIsLoading(true);
    try {
      // Use the structured fetch which expects JSON response { fortune, file, index }
      const fortune = await fortuneService.getFortuneByIndex(currentFortune.file, newIndex);
      setCurrentFortune(fortune);
    } catch (error) {
      console.error("Failed to fetch next/prev fortune", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative text-slate-100 overflow-hidden flex flex-col font-sans transition-colors duration-500">
      
      {theme === 'dark' ? <WaveBackground /> : <MountainBackground />}
      
      <Navigation currentView={view} onChangeView={setView} />

      <main className="flex-grow relative z-10 flex flex-col w-full max-w-7xl mx-auto px-4 md:px-6 pb-32">
        
        {view === AppView.HOME && (
          <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh] gap-8 md:gap-12 animate-in fade-in zoom-in duration-700 py-8">
            
            <div className="w-full flex justify-center">
              {currentFortune && (
                <FortuneCard 
                  fortune={currentFortune} 
                  isLoading={isLoading} 
                  onRefresh={fetchRandomFortune} 
                  onNavigateToFile={handleNavigateToFile}
                  onIndexChange={handleIndexChange}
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
          <div className="w-full pt-6">
            <FileBrowser jumpTo={jumpLocation} />
          </div>
        )}

      </main>

      <footer className="relative z-10 w-full text-center py-6 text-slate-400 dark:text-slate-600 text-[10px] tracking-widest uppercase transition-colors duration-500">
        <p>Fortune Waves • <a href="https://fortune.luka.sh" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Luka.sh</a> • Unix Wisdom</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;