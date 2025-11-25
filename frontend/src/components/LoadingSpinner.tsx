'use client';

export const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-6 max-w-sm mx-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-violet-500/30 rounded-full" />
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-violet-500 rounded-full animate-spin" />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white mb-2">
            Analyzing Image
          </h3>
          <p className="text-slate-400 text-sm">
            Our AI is examining your image...
          </p>
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-violet-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

