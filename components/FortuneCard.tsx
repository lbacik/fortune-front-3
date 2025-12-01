import React, { useState } from 'react';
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
    <div className={`relative w-full mx-auto p-1 ${compact ? '' : 'max-w-2xl'}`}>
      {/* Glow effect only on hover for compact cards */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-cyan-400 to-indigo-600 rounded-2xl blur opacity-0 transition duration-500 ${compact ? 'group-hover:opacity-20' : 'opacity-20 animate-pulse'}`}></div>
      
      <div className={`relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl flex flex-col justify-center items-center text-center transition-all duration-300
        ${compact ? 'p-6 hover:bg-slate-800/80 hover:border-slate-600' : 'p-8 md:p-12 min-h-[300px]'}
      `}>
        
        {!compact && <Quote className="text-cyan-500/30 w-12 h-12 mb-6 absolute top-8 left-8 transform -scale-x-100" />}
        
        <div className="relative z-10 w-full text-left md:text-center">
          {isLoading ? (
             <div className="animate-pulse space-y-4 w-full max-w-lg mx-auto">
                <div className="h-4 bg-slate-700 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-slate-700 rounded w-full mx-auto"></div>
                <div className="h-4 bg-slate-700 rounded w-5/6 mx-auto"></div>
             </div>
          ) : (
            <div className="space-y-4">
               <p className={`font-serif text-slate-100 drop-shadow-lg selection:bg-cyan-500/30 whitespace-pre-wrap ${compact ? 'text-lg leading-relaxed' : 'text-2xl md:text-3xl leading-relaxed'}`}>
                {fortune.text}
              </p>
              {fortune.source && (
                <p className="text-sm text-cyan-400 font-medium tracking-wider uppercase mt-4 opacity-80">
                  — {fortune.source}
                </p>
              )}
            </div>
          )}
        </div>

        {!compact && <Quote className="text-cyan-500/30 w-12 h-12 mt-6 absolute bottom-8 right-8" />}
        
        {/* Actions Bar - Always visible on mobile, hover on desktop */}
        {!hideActions && !isLoading && (
          <div className="absolute bottom-4 left-0 w-full flex justify-center gap-4 opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity duration-300">
             <button 
               onClick={handleCopy}
               className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700"
               title="Copy to clipboard"
             >
               {copied ? <Check size={18} /> : <Copy size={18} />}
             </button>
             <button 
               onClick={handleShare}
               className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700"
               title="Share"
             >
               <Share2 size={18} />
             </button>
          </div>
        )}

        {/* File Info Footer */}
        {!isLoading && fortune.file && typeof fortune.index === 'number' && !compact && (
          <div className="absolute -bottom-10 w-full text-center">
             <button 
               onClick={() => onNavigateToFile && onNavigateToFile(fortune.file!, fortune.index!)}
               className="inline-flex items-center gap-2 text-[10px] md:text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors bg-slate-900/50 px-3 py-1 rounded-full border border-slate-800 hover:border-cyan-500/30"
             >
               <FileText size={12} />
               <span>{fortune.file}:{fortune.index}</span>
             </button>
          </div>
        )}
        
        {/* Compact Mode Copy Button */}
        {compact && (
          <div className="mt-4 pt-4 w-full border-t border-slate-700/50 flex justify-between items-center">
             <span className="text-xs font-mono text-slate-500 truncate max-w-[200px]">{fortune.category}</span>
             <button 
               onClick={handleCopy}
               className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-cyan-400 transition-colors"
             >
               {copied ? <Check size={14} /> : <Copy size={14} />}
               <span>{copied ? 'Copied' : 'Copy'}</span>
             </button>
          </div>
        )}
      </div>
    </div>
  );
};