import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Folder, FileText, ArrowLeft, ChevronRight, Loader2, Home, Search, X } from 'lucide-react';
import { fortuneService } from '../services/fortuneService';
import { FortuneCard } from './FortuneCard';

interface FileBrowserProps {
  jumpTo?: { path: string; index: number } | null;
}

export const FileBrowser: React.FC<FileBrowserProps> = ({ jumpTo }) => {
  const [pathStack, setPathStack] = useState<string[]>([]);
  const [items, setItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  
  const nextIndexRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const currentPath = pathStack.join('');
  const isViewingFile = pathStack.length > 0 && !pathStack[pathStack.length - 1].endsWith('/');

  const fetchContent = useCallback(async (path: string) => {
    setLoading(true);
    try {
      const data = await fortuneService.getExploreContent(path);
      setItems(data);
      if (nextIndexRef.current !== null) {
        setSelectedIndex(nextIndexRef.current);
        nextIndexRef.current = null;
      } else {
        setSelectedIndex(0);
      }
    } catch (error) {
      console.error("Explore error", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (jumpTo) {
      const parts = jumpTo.path.split('/');
      const newStack = parts.map((part, index) => {
        if (index < parts.length - 1) return part + '/';
        return part;
      });
      const newPath = newStack.join('');

      if (newPath === currentPath) {
        setSelectedIndex(jumpTo.index);
      } else {
        nextIndexRef.current = jumpTo.index;
        setPathStack(newStack);
      }
    }
  }, [jumpTo, currentPath]);

  useEffect(() => {
    fetchContent(currentPath);
  }, [currentPath, fetchContent]);

  useEffect(() => {
    setSearchQuery('');
  }, [pathStack]);

  useEffect(() => {
    if (isViewingFile && listRef.current) {
      const activeButton = listRef.current.children[selectedIndex] as HTMLElement;
      if (activeButton) {
        activeButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedIndex, isViewingFile, items]);

  const handleNavigate = (item: string) => {
    setPathStack(prev => [...prev, item]);
  };

  const handleBack = () => {
    setPathStack(prev => prev.slice(0, -1));
  };

  const handleBreadcrumbClick = (index: number) => {
    setPathStack(prev => prev.slice(0, index + 1));
  };

  const handleHomeClick = () => {
    setPathStack([]);
  };

  const processedItems = useMemo(() => {
    if (isViewingFile) return items;
    let result = [...items];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => item.toLowerCase().includes(q));
    }
    result.sort((a, b) => {
      const isDirA = a.endsWith('/');
      const isDirB = b.endsWith('/');
      if (isDirA && !isDirB) return -1;
      if (!isDirA && isDirB) return 1;
      return a.localeCompare(b);
    });
    return result;
  }, [items, searchQuery, isViewingFile]);

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col h-full transition-colors duration-500">
      {/* Navigation Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 p-3 rounded-xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 shadow-lg">
        <div className="flex items-center flex-wrap gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button 
            onClick={handleHomeClick}
            className="flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700/50"
          >
            <Home size={14} />
            <span className="hidden sm:inline">root</span>
          </button>
          
          {pathStack.map((segment, index) => {
            const isLast = index === pathStack.length - 1;
            const label = segment.replace(/\/$/, '');
            return (
              <React.Fragment key={index}>
                <ChevronRight size={14} className="text-slate-400 dark:text-slate-600 flex-shrink-0" />
                <button
                  disabled={isLast}
                  onClick={() => handleBreadcrumbClick(index)}
                  className={`transition-colors truncate max-w-[100px] sm:max-w-[150px] px-2 py-1 rounded ${
                    isLast 
                      ? 'text-cyan-600 dark:text-cyan-400 font-bold bg-cyan-50 dark:bg-cyan-900/20' 
                      : 'hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                  }`}
                >
                  {label}
                </button>
              </React.Fragment>
            );
          })}
        </div>
        
        <div className="flex items-center gap-4 self-end md:self-auto">
          {!isViewingFile && (
            <div className="relative group w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-4 h-4 group-focus-within:text-cyan-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Filter items..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-8 py-1.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-full text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 w-48 md:w-56 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-white"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          )}

          {isViewingFile && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pr-2 border-l border-slate-200 dark:border-slate-700 pl-4">
               <span className="hidden sm:inline">Items:</span> 
               <span className="font-mono text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30 px-2 py-0.5 rounded">{items.length}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-[500px] bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl overflow-hidden shadow-2xl relative transition-colors duration-500">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3 z-20 bg-white/80 dark:bg-slate-900/80">
            <Loader2 className="animate-spin text-cyan-500" size={32} />
            <p>Consulting the archives...</p>
          </div>
        ) : isViewingFile ? (
          <div className="flex h-[65vh] md:h-[600px]">
            
            {/* LEFT PANEL: List View */}
            <div className="w-full md:w-1/3 border-r border-slate-200 dark:border-slate-700/50 flex flex-col bg-slate-50/50 dark:bg-slate-800/20">
              <div className="p-3 border-b border-slate-200 dark:border-slate-700/50 bg-white/40 dark:bg-slate-800/40">
                <button 
                   onClick={handleBack}
                   className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white transition-colors w-full p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700/50"
                >
                  <ArrowLeft size={14} /> Back to directory
                </button>
              </div>
              
              <div 
                ref={listRef}
                className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent"
              >
                {items.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 text-sm">No fortunes found in this file.</div>
                ) : (
                  items.map((text, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedIndex(idx)}
                      className={`w-full text-left p-4 border-b border-slate-200/50 dark:border-slate-700/30 transition-all duration-200 group relative
                        ${selectedIndex === idx 
                          ? 'bg-cyan-50 dark:bg-cyan-900/20 border-l-4 border-l-cyan-500' 
                          : 'hover:bg-white dark:hover:bg-slate-800/50 border-l-4 border-l-transparent hover:border-l-slate-300 dark:hover:border-l-slate-600'
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`mt-0.5 font-mono text-[10px] ${selectedIndex === idx ? 'text-cyan-600 dark:text-cyan-500' : 'text-slate-400 dark:text-slate-600'}`}>
                          #{idx + 1}
                        </span>
                        <p className={`text-xs leading-relaxed line-clamp-3 font-serif ${selectedIndex === idx ? 'text-slate-900 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-300'}`}>
                          {text.slice(0, 100).trim()}
                          {text.length > 100 && '...'}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* RIGHT PANEL: Detail View */}
            <div className="hidden md:flex md:w-2/3 bg-slate-50/30 dark:bg-slate-900/30 flex-col relative overflow-hidden">
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
               
               <div className="flex-1 overflow-y-auto p-8 lg:p-12 flex items-center justify-center">
                  {items[selectedIndex] && (
                    <div className="w-full max-w-2xl animate-in zoom-in-95 duration-300" key={selectedIndex}>
                       <FortuneCard 
                          fortune={{ 
                            id: `f-${selectedIndex}`, 
                            text: items[selectedIndex], 
                            category: pathStack[pathStack.length-1].replace(/\/$/, ''),
                            file: pathStack.join(''),
                            index: selectedIndex
                          }} 
                          isLoading={false}
                          onRefresh={() => {}} 
                          compact={false}
                       />
                       <div className="mt-6 text-center">
                         <span className="text-xs text-slate-400 dark:text-slate-600 font-mono uppercase tracking-widest">
                           Entry {selectedIndex + 1} of {items.length}
                         </span>
                       </div>
                    </div>
                  )}
               </div>
            </div>
          </div>
        ) : (
          /* Directory Grid View */
          <div className="p-6 md:p-8 overflow-y-auto h-[65vh] md:h-[600px] bg-slate-50/50 dark:bg-slate-800/20">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {processedItems.map((item) => {
                const isDir = item.endsWith('/');
                const name = item.replace(/\/$/, '');
                
                return (
                  <button
                    key={item}
                    onClick={() => handleNavigate(item)}
                    className="group flex flex-col items-center justify-between p-6 rounded-xl bg-white/60 dark:bg-slate-800/60 hover:bg-white/90 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-900/5 dark:hover:shadow-cyan-900/10 hover:-translate-y-1 text-center h-40"
                  >
                    <div className={`mt-2 p-4 rounded-full bg-slate-100 dark:bg-slate-900/80 shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                      {isDir ? (
                        <Folder className="w-8 h-8 text-amber-500/70 dark:text-amber-200/70 group-hover:text-amber-600 dark:group-hover:text-amber-200" />
                      ) : (
                        <FileText className="w-8 h-8 text-cyan-600/70 dark:text-cyan-200/70 group-hover:text-cyan-700 dark:group-hover:text-cyan-200" />
                      )}
                    </div>
                    <div className="w-full mt-3">
                      <span className="block text-slate-700 dark:text-slate-300 font-medium text-sm group-hover:text-slate-900 dark:group-hover:text-white truncate w-full">
                        {name}
                      </span>
                      <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1">
                        {isDir ? 'Directory' : 'File'}
                      </span>
                    </div>
                  </button>
                );
              })}
              
              {processedItems.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400 dark:text-slate-500 opacity-60">
                  {searchQuery ? (
                     <>
                      <Search className="w-12 h-12 mb-4 text-slate-300 dark:text-slate-700" />
                      <p>No matches found for "{searchQuery}"</p>
                     </>
                  ) : (
                    <>
                      <Folder className="w-16 h-16 mb-4 text-slate-300 dark:text-slate-700" />
                      <p>This directory is empty.</p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};