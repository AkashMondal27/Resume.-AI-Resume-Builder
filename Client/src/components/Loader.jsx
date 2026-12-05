import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-white">
      <div className="relative flex items-center justify-center">
        {/* Soft ambient glow */}
        <div className="absolute size-16 rounded-full bg-orange-400/20 blur-md animate-pulse" />
        
        {/* Outer static track */}
        <div className="size-12 rounded-full border-4 border-orange-100" />
        
        {/* Inner spinning arc */}
        <div className="absolute size-12 rounded-full border-4 border-transparent border-t-orange-500 border-r-orange-400 animate-spin" />
        
        {/* Center dot */}
        <div className="absolute size-2 rounded-full bg-orange-500 animate-ping" />
      </div>

      <p className="text-sm font-medium tracking-wide text-gray-500 animate-pulse">
        Loading resume...
      </p>
    </div>
  );
};

export default Loader;