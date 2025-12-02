import React from 'react';

export const MountainBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-white">
      
      {/* Moving Clouds */}
      <div className="absolute top-10 left-0 w-full h-32 opacity-80">
        <div className="absolute cloud-anim top-4">
           <svg width="120" height="60" viewBox="0 0 120 60" fill="white" className="drop-shadow-md text-white">
              <path d="M10,40 Q25,25 40,35 Q55,15 80,30 Q100,20 110,40 H10 Z" />
           </svg>
        </div>
        <div className="absolute cloud-anim-slow top-12" style={{ animationDelay: '-20s' }}>
           <svg width="160" height="80" viewBox="0 0 160 80" fill="white" className="drop-shadow-md text-white">
              <path d="M10,50 Q30,30 50,40 Q70,10 100,30 Q130,20 150,50 H10 Z" />
           </svg>
        </div>
        <div className="absolute cloud-anim top-24" style={{ animationDelay: '-40s', animationDuration: '80s' }}>
           <svg width="100" height="50" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm text-white">
              <path d="M10,35 Q20,25 35,30 Q45,15 65,25 Q85,20 90,35 H10 Z" />
           </svg>
        </div>
      </div>

      {/* Static Mountains */}
      <div className="absolute bottom-0 left-0 w-full h-64 md:h-96">
        <svg
          className="absolute bottom-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 320"
        >
          {/* Back Mountain Range - Lightest */}
          <path 
            d="M0,320 L200,100 L400,320 L600,150 L800,320 L1000,120 L1200,320 Z" 
            fill="#e0f2fe" // sky-100
            className="transform scale-y-110 origin-bottom"
          />
          
          {/* Middle Mountain Range */}
          <path 
            d="M-100,320 L150,180 L350,320 L550,200 L750,320 L950,220 L1300,320 Z" 
            fill="#bae6fd" // sky-200
          />
          
          {/* Front Mountain Range - Darkest Blue/Grey */}
          <path 
            d="M0,320 L100,220 L300,320 L500,250 L800,320 L1000,280 L1200,320 Z" 
            fill="#7dd3fc" // sky-300
            opacity="0.6"
          />
        </svg>
      </div>
      
      {/* Fog Overlay at bottom */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
};