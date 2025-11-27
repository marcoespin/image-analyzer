'use client';

export const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50">
      <div className="glass-panel p-8 rounded-2xl flex flex-col items-center gap-6 max-w-sm mx-4 border-white/10">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-2 border-white/5 rounded-full" />
          <div className="absolute inset-0 border-2 border-t-white/80 border-r-white/0 border-b-white/0 border-l-white/0 rounded-full animate-spin" />
          <div className="absolute inset-2 border-2 border-t-white/0 border-r-white/40 border-b-white/0 border-l-white/0 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-xl font-light text-white tracking-wide">
            Processing
          </h3>
          <p className="text-white/40 text-sm">
            AI is analyzing visual data...
          </p>
        </div>
      </div>
    </div>
  );
};
