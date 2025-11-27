'use client';

import { useAnalyzeImage } from '@/hooks/useAnalyzeImage';
import {
  ImageUploader,
  AnalyzeButton,
  LoadingSpinner,
  ResultsDisplay,
  ErrorMessage,
} from '@/components';
import { useState, useEffect } from 'react';

export default function Home() {
  const {
    loading,
    error,
    result,
    previewUrl,
    selectedFile,
    selectFile,
    analyze,
    reset,
  } = useAnalyzeImage();

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
      document.documentElement.classList.add('light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('light');
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden transition-colors duration-500">
      
      {/* Organic Background Orbs (Monochrome) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[80vh] h-[80vh] rounded-full blur-[120px] animate-float-slow orb-1" />
        <div className="absolute top-[20%] right-[-15%] w-[60vh] h-[60vh] rounded-full blur-[100px] animate-float-delayed orb-2" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50vh] h-[50vh] rounded-full blur-[100px] animate-float orb-3" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </div>

      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={toggleTheme}
          className="glass-panel p-3 rounded-full hover:rotate-12 transition-transform duration-300 shadow-lg group"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>

      {loading && <LoadingSpinner />}

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center gap-16">
        
        {/* Title in Floating Glass Container */}
        <header className="text-center relative max-w-2xl mx-auto w-full perspective-1000">
          <div className="inline-block transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="glass-panel px-10 py-8 rounded-3xl border border-[var(--glass-border)] shadow-2xl backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--text-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-glass-primary mb-2 relative z-10 drop-shadow-lg">
                Image<span className="font-light italic opacity-70 ml-2">Analyzer</span>
              </h1>
              <div className="h-1 w-24 bg-[var(--text-primary)] mx-auto rounded-full opacity-40" />
              <p className="text-sm md:text-base text-glass-secondary font-medium tracking-widest mt-4 uppercase">
                AI-POWERED VISION
              </p>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="w-full transition-all duration-500 ease-in-out min-h-[400px]">
          {error && (
            <div className="mb-10 max-w-md mx-auto transform -rotate-1">
              <ErrorMessage message={error} onDismiss={reset} />
            </div>
          )}

          {result && previewUrl ? (
            <div className="animate-fade-in-up">
              <ResultsDisplay result={result} imageUrl={previewUrl} />
              
              <div className="flex justify-center mt-16 transform rotate-1">
                <button
                  onClick={reset}
                  className="glass-button-primary px-10 py-4 rounded-full flex items-center gap-4 text-sm font-bold uppercase tracking-wider hover:scale-105 transition-transform duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Scan New Image
                </button>
              </div>
            </div>
          ) : (
            /* Upload Area - Messy Stack Layout */
            <div className="relative w-full max-w-5xl mx-auto perspective-1000">
              
              {/* Messy Background Layers */}
              <div className="absolute top-4 left-0 w-full h-full bg-[var(--glass-card)] rounded-[3rem] -rotate-1 scale-[0.98] opacity-40 border border-[var(--glass-border)] -z-10 transition-transform duration-700" />
              <div className="absolute -top-4 right-4 w-full h-full bg-[var(--glass-panel)] rounded-[3rem] rotate-2 scale-[0.96] opacity-30 border border-[var(--glass-border)] -z-20 transition-transform duration-700" />

              {/* Main Container */}
              <div className="glass-panel rounded-[3rem] p-8 md:p-16 shadow-2xl border border-[var(--glass-border)] relative z-10 transform transition-transform hover:scale-[1.005] duration-500">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Text Side (Col 5) */}
                  <div className="lg:col-span-5 space-y-10 text-center lg:text-left">
                    <div className="space-y-4 transform -rotate-1">
                      <h2 className="text-4xl md:text-6xl font-bold text-glass-primary leading-none tracking-tight">
                        Drag &<br/>
                        <span className="text-[var(--text-secondary)] font-serif italic">Drop</span>
                      </h2>
                      <p className="text-glass-secondary text-lg leading-relaxed font-light">
                        Upload an image to detect objects, scenes, and details with high precision.
                      </p>
                    </div>
                    
                    <div className="w-full max-w-xs mx-auto lg:mx-0 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                      <AnalyzeButton
                        onClick={analyze}
                        disabled={!selectedFile}
                        loading={loading}
                      />
                    </div>
                  </div>

                  {/* Uploader Side (Col 7) */}
                  <div className="lg:col-span-7 relative group perspective-1000">
                    <div className="relative transform rotate-2 group-hover:rotate-0 transition-all duration-500 ease-out shadow-2xl rounded-[2rem]">
                      <ImageUploader
                        onFileSelect={selectFile}
                        previewUrl={previewUrl}
                        disabled={loading}
                      />
                      
                      {/* Floating Sticker */}
                      <div className="absolute -top-6 -right-6 glass-sticker px-5 py-2 rounded-xl -rotate-12 shadow-xl z-20 animate-float-delayed border border-[var(--text-primary)]/20">
                        <span className="text-xs font-bold text-glass-primary tracking-widest">RAW INPUT</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="py-12 text-center">
          <p className="text-[10px] font-mono text-glass-secondary uppercase tracking-[0.3em] opacity-50 hover:opacity-100 transition-opacity cursor-default">
            Authentic Monochrome System • 2025
          </p>
        </footer>
      </div>
    </main>
  );
}
