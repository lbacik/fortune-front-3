import React, { useState, useMemo } from 'react';
import { Fortune } from '../types';
import { Quote, Copy, Check, Share2, FileText, Type, Minus, Plus, Maximize, ChevronUp, ChevronDown } from 'lucide-react';

interface FortuneCardProps {
  fortune: Fortune;
  isLoading: boolean;
  onRefresh: () => void;
  onNavigateToFile?: (path: string, index: number) => void;
  onIndexChange?: (newIndex: number) => void;
  hideActions?: boolean;
  compact?: boolean;
}

const FONT_OPTIONS = [
  { label: 'Mono', class: 'font-mono' },
  { label: 'Sans', class: 'font-sans' },
  { label: 'Serif', class: 'font-serif' },
  { label: 'Type', class: 'font-typewriter' },
];

// Tailwind size scale for navigation
const SIZE_SCALE = [
  'text-[10px] leading-tight', 
  'text-xs leading-snug', 
  'text-sm leading-relaxed', 
  'text-base leading-relaxed', 
  'text-lg leading-relaxed', 
  'text-xl leading-relaxed', 
  'text-2xl leading-normal', 
  'text-3xl leading-normal', 
  'text-4xl leading-normal'
];

// Tailwind width scale for box sizing
const WIDTH_SCALE = [
  'max-w-sm', 'max-w-md', 'max-w-lg', 'max-w-xl', 'max-w-2xl',
  'max-w-3xl', 'max-w-4xl', 'max-w-5xl', 'max-w-6xl', 'max-w-7xl', 'max-w-[95vw]'
];

// Tailwind min-height scale for box sizing
const MIN_HEIGHT_SCALE = [
  'min-h-[200px]', 'min-h-[250px]', 'min-h-[300px]', 'min-h-[350px]',
  'min-h-[400px]', 'min-h-[450px]', 'min-h-[500px]', 'min-h-[550px]',
  'min-h-[600px]', 'min-h-[650px]', 'min-h-[700px]'
];

export const FortuneCard: React.FC<FortuneCardProps> = ({ 
  fortune, 
  isLoading, 
  onRefresh,
  onNavigateToFile,
  onIndexChange,
  hideActions = false,
  compact = false 
}) => {
  const [copied, setCopied] = useState(false);
  
  // Customization State
  const [fontFamily, setFontFamily] = useState('font-mono');
  const [sizeOffset, setSizeOffset] = useState(0);
  const [boxSizeOffset, setBoxSizeOffset] = useState(0);

  // Intelligent content analysis
  const contentStats = useMemo(() => {
    const text = fortune.text || '';
    const lines = text.split('\n');
    const charCount = text.length;
    const lineCount = lines.length;
    const maxLineLength = Math.max(...lines.map(l => l.length));
    
    // Heuristic for dense content (ASCII art, tables, code)
    const isDense = maxLineLength > 60 || (lineCount > 10 && maxLineLength > 50);
    const isVeryWide = maxLineLength > 80;
    const isShort = charCount < 100 && lineCount < 4;

    return { charCount, lineCount, maxLineLength, isDense, isVeryWide, isShort };
  }, [fortune.text]);

  // Reset customization when fortune changes
  React.useEffect(() => {
    setSizeOffset(0);
    setBoxSizeOffset(0);
  }, [fortune.id]);

  // --- Style Calculators ---

  // Font Size Logic
  const getBaseSizeIndex = () => {
    if (compact) return 1; // text-xs
    if (contentStats.maxLineLength > 100) return 0; // text-[10px]
    if (contentStats.maxLineLength > 70) return 2; // text-sm
    if (contentStats.charCount < 60) return 8; // text-4xl
    if (contentStats.charCount < 200) return 6; // text-2xl
    if (contentStats.charCount < 600) return 4; // text-lg
    return 3; // text-base
  };

  const getFontClass = () => {
    if (compact) return 'text-xs leading-relaxed font-mono';
    const baseIndex = getBaseSizeIndex();
    const finalIndex = Math.max(0, Math.min(SIZE_SCALE.length - 1, baseIndex + sizeOffset));
    return `${SIZE_SCALE[finalIndex]} ${fontFamily}`;
  };

  // Box Width Logic
  const getBaseWidthIndex = () => {
    if (compact) return 0; 
    if (contentStats.isVeryWide) return 9; // max-w-7xl
    if (contentStats.isShort) return 4; // max-w-2xl
    return 7; // max-w-5xl
  };

  const getWrapperClasses = () => {
    if (compact) return '';
    const base = getBaseWidthIndex();
    const idx = Math.max(0, Math.min(WIDTH_SCALE.length - 1, base + boxSizeOffset));
    return WIDTH_SCALE[idx];
  };

  // Box Height Logic
  const getMinHeightClass = () => {
    if (compact) return '';
    const base = 2; // min-h-[300px]
    const idx = Math.max(0, Math.min(MIN_HEIGHT_SCALE.length - 1, base + boxSizeOffset));
    return MIN_HEIGHT_SCALE[idx];
  };

  const getContainerClasses = () => {
    if (compact) return 'p-6 hover:bg-white/80 dark:hover:bg-slate-800/80 border-slate-200 dark:border-slate-600';
    
    let padding = 'p-8 md:p-16 pb-20 md:pb-28'; // Bottom padding accommodates the controls bar
    if (contentStats.isVeryWide) padding = 'p-4 md:p-8 pb-20 md:pb-28';
    
    return `${padding} ${getMinHeightClass()}`;
  };

  // --- Handlers ---

  const handleCopy = () => {
    navigator.clipboard.writeText(fortune.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Fortune',
          text: fortune.text,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing', error);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className={`relative w-full mx-auto p-1 transition-all duration-300 ${getWrapperClasses()}`}>
      {/* Glow effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-cyan-400 to-indigo-600 rounded-2xl blur opacity-0 transition duration-500 ${compact ? 'group-hover:opacity-20' : 'opacity-20 animate-pulse'}`}></div>
      
      <div className={`
        relative 
        bg-white/80 dark:bg-slate-900/80 
        backdrop-blur-xl 
        border border-slate-200/50 dark:border-slate-700/50 
        rounded-xl shadow-2xl 
        flex flex-col justify-center items-center text-center 
        transition-all duration-500 
        overflow-hidden 
        ${getContainerClasses()}
      `}>
        
        {!compact && !contentStats.isDense && <Quote className="text-cyan-600/10 dark:text-cyan-500/10 w-24 h-24 mb-6 absolute top-4 left-4 transform -scale-x-100" />}
        
        {/* Content Container */}
        <div className="relative z-10 w-full flex flex-col items-center">
          {isLoading ? (
             <div className="animate-pulse space-y-4 w-full max-w-lg mx-auto py-12">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full mx-auto"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6 mx-auto"></div>
             </div>
          ) : (
            <div className={`w-fit max-w-full text-left`}>
               <pre className={`text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words transition-all duration-300 ${getFontClass()}`}>
                {fortune.text}
              </pre>
              
              {fortune.source && (
                <p className="text-right text-sm text-cyan-600 dark:text-cyan-400 font-sans font-medium tracking-wider uppercase mt-6 opacity-80">
                  — {fortune.source}
                </p>
              )}
            </div>
          )}
        </div>

        {!compact && !contentStats.isDense && <Quote className="text-cyan-600/10 dark:text-cyan-500/10 w-24 h-24 mt-6 absolute bottom-4 right-4" />}
        
        {/* Actions Bar (Center) */}
        {!hideActions && !isLoading && (
          <div className={`flex justify-center gap-3 transition-opacity duration-300 z-20 
            ${compact ? 'mt-4 pt-4 w-full border-t border-slate-200 dark:border-slate-700/50 justify-between' : 'mt-12 opacity-50 hover:opacity-100'}
          `}>
             
             {compact ? (
                <>
                  <span className="text-xs font-mono text-slate-500 truncate max-w-[200px]">{fortune.category}</span>
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </>
             ) : (
               <>
                 <button 
                   onClick={handleCopy}
                   className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors border border-slate-200 dark:border-slate-700/50 text-sm"
                   title="Copy to clipboard"
                 >
                   {copied ? <Check size={16} /> : <Copy size={16} />}
                   <span>Copy</span>
                 </button>
                 <button 
                   onClick={handleShare}
                   className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors border border-slate-200 dark:border-slate-700/50 text-sm"
                   title="Share"
                 >
                   <Share2 size={16} />
                   <span>Share</span>
                 </button>
               </>
             )}
          </div>
        )}

        {/* BOTTOM UTILS BAR */}
        {!isLoading && !compact && (
          <div className="absolute bottom-0 left-0 w-full px-4 py-3 flex justify-between items-center z-30 pointer-events-none">
            
            {/* Left: Appearance Utils */}
            <div className="pointer-events-auto flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-md">
              
              {/* Font Type */}
              <div className="relative flex items-center">
                 <Type size={14} className="absolute left-2 text-slate-400" />
                 <select 
                   value={fontFamily}
                   onChange={(e) => setFontFamily(e.target.value)}
                   className="pl-7 pr-2 py-1 bg-transparent text-xs font-medium text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer appearance-none hover:text-cyan-600 dark:hover:text-cyan-400 w-24"
                   title="Font Family"
                 >
                   {FONT_OPTIONS.map(font => (
                     <option key={font.class} value={font.class} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                       {font.label}
                     </option>
                   ))}
                 </select>
              </div>
              
              <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-1"></div>
              
              {/* Font Size */}
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setSizeOffset(prev => prev - 1)}
                  disabled={getBaseSizeIndex() + sizeOffset <= 0}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Smaller text"
                >
                  <Minus size={14} />
                </button>
                <button 
                  onClick={() => setSizeOffset(prev => prev + 1)}
                  disabled={getBaseSizeIndex() + sizeOffset >= SIZE_SCALE.length - 1}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Larger text"
                >
                  <Plus size={14} />
                </button>
              </div>

              <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-1"></div>

              {/* Box Size */}
              <div className="flex items-center gap-1">
                 <Maximize size={14} className="text-slate-400 mx-1" />
                 <button 
                  onClick={() => setBoxSizeOffset(prev => prev - 1)}
                  disabled={getBaseWidthIndex() + boxSizeOffset <= 0}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Smaller box"
                >
                  <Minus size={14} />
                </button>
                <button 
                  onClick={() => setBoxSizeOffset(prev => prev + 1)}
                  disabled={getBaseWidthIndex() + boxSizeOffset >= WIDTH_SCALE.length - 1}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Larger box"
                >
                  <Plus size={14} />
                </button>
              </div>

            </div>

            {/* Right: File Info & Navigation */}
            {fortune.file && typeof fortune.index === 'number' && (
              <div className="pointer-events-auto flex items-center gap-1">
                <button 
                  onClick={() => onNavigateToFile && onNavigateToFile(fortune.file!, fortune.index!)}
                  className="group inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-500 dark:text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 dark:hover:border-slate-700 backdrop-blur-sm h-8"
                  title="View in Context"
                >
                  <FileText size={10} />
                  <span>{fortune.file}:{fortune.index}</span>
                </button>

                {onIndexChange && (
                  <div className="flex flex-col gap-0.5">
                    <button 
                      onClick={() => onIndexChange(fortune.index! - 1)}
                      disabled={fortune.index! <= 1} // Assuming 1-based index from backend or 0-based? Backend typically 1-based for display but let's allow 0 if API supports it.
                      className="bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 rounded-t border-t border-r border-l border-transparent hover:border-slate-200 dark:hover:border-slate-700 p-0.5 w-6 h-4 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                      title="Previous Fortune"
                    >
                      <ChevronUp size={10} />
                    </button>
                    <button 
                      onClick={() => onIndexChange(fortune.index! + 1)}
                      className="bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 rounded-b border-b border-r border-l border-transparent hover:border-slate-200 dark:hover:border-slate-700 p-0.5 w-6 h-4 flex items-center justify-center"
                      title="Next Fortune"
                    >
                      <ChevronDown size={10} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};