import React from 'react';

export const WaveBackground: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-0 pointer-events-none select-none overflow-hidden h-64 md:h-96">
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
      
      {/* Gradient overlay to blend waves into the background at the very bottom if needed */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
    </div>
  );
};