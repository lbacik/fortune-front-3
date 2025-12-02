import React from 'react';

export const WaveBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      
      {/* Static Moon */}
      <div className="absolute top-10 right-10 md:top-20 md:right-20 opacity-80">
        <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#f1f5f9" className="drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
          <circle cx="65" cy="35" r="8" fill="#e2e8f0" opacity="0.5" />
          <circle cx="40" cy="65" r="12" fill="#e2e8f0" opacity="0.5" />
          <circle cx="30" cy="30" r="5" fill="#e2e8f0" opacity="0.5" />
        </svg>
      </div>

      {/* Static Clouds (Low opacity) */}
      <div className="absolute top-32 left-[10%] opacity-[0.03] scale-150">
        <svg width="200" height="100" viewBox="0 0 200 100">
           <path d="M20,60 Q40,30 70,50 T120,50 T170,60 Z" fill="white" />
        </svg>
      </div>
      <div className="absolute top-10 right-[30%] opacity-[0.02] scale-125">
        <svg width="200" height="100" viewBox="0 0 200 100">
           <path d="M20,60 Q40,30 70,50 T120,50 T170,60 Z" fill="white" />
        </svg>
      </div>

      {/* Moving Waves */}
      <div className="absolute bottom-0 left-0 w-full h-64 md:h-96">
        <svg
          className="absolute bottom-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 24 150 28"
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
            />
          </defs>
          
          {/* Layer 1: Darkest, slowest */}
          <g className="wave-anim">
            <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.05)" />
          </g>
          
          {/* Layer 2: Medium */}
          <g className="wave-anim-slow">
            <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.1)" />
          </g>

          {/* Layer 3: Lightest, fastest */}
          <g className="wave-anim-fast">
            <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.15)" />
          </g>
          
           {/* Layer 4: Front */}
          <g className="wave-anim" style={{ animationDuration: '20s' }}>
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(255,255,255,0.2)" />
          </g>
        </svg>
      </div>
    </div>
  );
};