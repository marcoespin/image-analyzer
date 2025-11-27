'use client';

export const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-xl flex items-center justify-center z-50 transition-colors duration-500">
      <div className="glass-panel p-10 rounded-[2rem] flex flex-col items-center gap-8 max-w-sm mx-4 shadow-2xl relative overflow-hidden">
        
        {/* Decorative Blur behind */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/10 to-transparent pointer-events-none" />

        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-[var(--glass-border)] rounded-full" />
          <div className="absolute inset-0 border-4 border-t-violet-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
          
          {/* Inner pulsing core */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-violet-500/20 rounded-full animate-pulse shadow-[0_0_20px_rgba(139,92,246,0.5)]" />
          </div>
        </div>
        
        <div className="text-center space-y-2 relative z-10">
          <h3 className="text-xl font-bold text-glass-primary tracking-wide">
            Processing Image
          </h3>
          <p className="text-glass-secondary text-sm font-light">
            Extracting visual semantics...
          </p>
        </div>
      </div>
    </div>
  );
};
