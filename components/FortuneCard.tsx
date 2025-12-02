import React, { useState, useMemo } from 'react';
import { Fortune } from '../types';
import { Quote, Copy, Check, Share2, FileText } from 'lucide-react';

interface FortuneCardProps {
  fortune: Fortune;
  isLoading: boolean;
  onRefresh: () => void;
  onNavigateToFile?: (path: string, index: number) => void;
  hideActions?: boolean;
  compact?: boolean;
}

export const FortuneCard: React.FC<FortuneCardProps> = ({ 
  fortune, 
  isLoading, 
  onRefresh,
  onNavigateToFile,
  hideActions = false,
  compact = false 
}) => {
  const [copied, setCopied] = useState(false);

  // Intelligent content analysis
  const contentStats = useMemo(() => {
    const text = fortune.text || '';
    const lines = text.split('\n');
    const charCount = text.length;
    const lineCount = lines.length;
    const maxLineLength = Math.max(...lines.map(l => l.length));
    
    // Heuristic for dense content (ASCII art, tables, code)
    // If lines are generally long and there are many of them, or if max line is very wide
    const isDense = maxLineLength > 60 || (lineCount > 10 && maxLineLength > 50);
    const isVeryWide = maxLineLength > 80;
    const isShort = charCount < 100 && lineCount < 4;

    return { charCount, lineCount, maxLineLength, isDense, isVeryWide, isShort };
  }, [fortune.text]);

  // Determine container classes based on stats
  const getContainerClasses = () => {
    if (compact) return 'p-6 hover:bg-slate-800/80 hover:border-slate-600';
    
    let padding = 'p-8 md:p-16';
    // Reduce padding for very wide content to maximize screen usage
    if (contentStats.isVeryWide) padding = 'p-4 md:p-8';
    
    return `${padding} min-h-[300px]`;
  };

  // Determine font size classes based on stats
  const getTextClasses = () => {
    if (compact) return 'text-xs leading-relaxed font-mono';

    // Priority 1: Handle width constraints (prevent wrapping issues)
    if (contentStats.maxLineLength > 100) return 'text-[10px] md:text-xs leading-tight font-mono';
    if (contentStats.maxLineLength > 70) return 'text-xs md:text-sm leading-snug font-mono';
    
    // Priority 2: Handle Length constraints
    if (contentStats.charCount < 60) return 'text-2xl md:text-4xl leading-normal font-mono font-medium';
    if (contentStats.charCount < 200) return 'text-lg md:text-2xl leading-relaxed font-mono';
    if (contentStats.charCount < 600) return 'text-base md:text-lg leading-relaxed font-mono';
    
    // Default fallback for long text
    return 'text-sm md:text-base leading-relaxed font-mono';
  };

  // Determine wrapper width
  const getWrapperClasses = () => {
    if (compact) return '';
    // If it's very wide, allow it to grow larger than the standard 4xl
    if (contentStats.isVeryWide) return 'max-w-7xl';
    if (contentStats.isShort) return 'max-w-2xl';
    return 'max-w-5xl';
  };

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
      
      <div className={`relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl flex flex-col justify-center items-center text-center transition-all duration-300 overflow-hidden ${getContainerClasses()}`}>
        
        {!compact && !contentStats.isDense && <Quote className="text-cyan-500/10 w-24 h-24 mb-6 absolute top-4 left-4 transform -scale-x-100" />}
        
        {/* Content Container - Uses inline-block/fit-content to wrap tight around text for centering */}
        <div className="relative z-10 w-full flex flex-col items-center">
          {isLoading ? (
             <div className="animate-pulse space-y-4 w-full max-w-lg mx-auto py-12">
                <div className="h-4 bg-slate-700 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-slate-700 rounded w-full mx-auto"></div>
                <div className="h-4 bg-slate-700 rounded w-5/6 mx-auto"></div>
             </div>
          ) : (
            <div className={`w-fit max-w-full text-left`}>
               {/* 
                  whitespace-pre-wrap: preserves newlines and spaces, but wraps if necessary.
                  break-words: ensures long words don't overflow.
                  font-mono: Critical for ASCII art alignment.
               */}
               <pre className={`text-slate-200 whitespace-pre-wrap break-words ${getTextClasses()}`}>
                {fortune.text}
              </pre>
              
              {fortune.source && (
                <p className="text-right text-sm text-cyan-400 font-sans font-medium tracking-wider uppercase mt-6 opacity-80">
                  — {fortune.source}
                </p>
              )}
            </div>
          )}
        </div>

        {!compact && !contentStats.isDense && <Quote className="text-cyan-500/10 w-24 h-24 mt-6 absolute bottom-4 right-4" />}
        
        {/* Actions Bar */}
        {!hideActions && !isLoading && (
          <div className={`flex justify-center gap-3 transition-opacity duration-300 z-20 
            ${compact ? 'mt-4 pt-4 w-full border-t border-slate-700/50 justify-between' : 'mt-12 opacity-50 hover:opacity-100'}
          `}>
             
             {compact ? (
                <>
                  <span className="text-xs font-mono text-slate-500 truncate max-w-[200px]">{fortune.category}</span>
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-cyan-400 transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </>
             ) : (
               <>
                 <button 
                   onClick={handleCopy}
                   className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700/50 text-sm"
                   title="Copy to clipboard"
                 >
                   {copied ? <Check size={16} /> : <Copy size={16} />}
                   <span>Copy</span>
                 </button>
                 <button 
                   onClick={handleShare}
                   className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700/50 text-sm"
                   title="Share"
                 >
                   <Share2 size={16} />
                   <span>Share</span>
                 </button>
               </>
             )}
          </div>
        )}

        {/* File Info Footer - Inside the Box */}
        {!isLoading && fortune.file && typeof fortune.index === 'number' && !compact && (
          <div className="absolute bottom-4 right-4 z-20">
             <button 
               onClick={() => onNavigateToFile && onNavigateToFile(fortune.file!, fortune.index!)}
               className="group inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-600 hover:text-cyan-400 transition-colors bg-slate-900/50 hover:bg-slate-800 px-2 py-1 rounded border border-transparent hover:border-slate-700 backdrop-blur-sm"
               title="View in Context"
             >
               <FileText size={10} />
               <span>{fortune.file}:{fortune.index}</span>
             </button>
          </div>
        )}
      </div>
    </div>
  );
};