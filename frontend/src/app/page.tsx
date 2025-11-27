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

  // Theme Management
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Load theme from local storage or system preference on mount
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
      
      {/* Dynamic Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full blur-[120px] animate-float orb-1 transition-colors duration-700" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[100px] animate-float-delayed orb-2 transition-colors duration-700" />
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      </div>

      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 glass-button p-3 rounded-full shadow-lg hover:rotate-12 transition-transform duration-300 group"
        aria-label="Toggle Theme"
      >
        {theme === 'dark' ? (
          <svg className="w-5 h-5 text-yellow-300 group-hover:text-yellow-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-slate-600 group-hover:text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
      </button>

      {/* Loading Overlay */}
      {loading && <LoadingSpinner />}

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-12">
        
        {/* Hero Section */}
        <header className="text-center space-y-6 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border-glass backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-glass-secondary">GPT-4o Vision</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white/80 to-white/20 dark:from-white dark:via-white/80 dark:to-white/20 light:from-slate-900 light:via-slate-800 light:to-slate-600 drop-shadow-2xl">
            Visual<span className="italic font-light">Sense</span>
          </h1>
          
          <p className="text-lg md:text-xl text-glass-secondary max-w-2xl mx-auto font-light leading-relaxed">
            Unleash the power of AI to decode the visual world. Upload any image for instant, detailed analysis and confidence scoring.
          </p>
        </header>

        {/* Main Interface Container */}
        <div className="w-full transition-all duration-500 ease-in-out">
          {error && (
            <div className="mb-8 animate-bounce-in">
              <ErrorMessage message={error} onDismiss={reset} />
            </div>
          )}

          {result && previewUrl ? (
            <div className="space-y-8 animate-fade-in-up">
              <ResultsDisplay result={result} imageUrl={previewUrl} />
              
              <div className="flex justify-center pt-4">
                <button
                  onClick={reset}
                  className="glass-button px-8 py-3 rounded-full flex items-center gap-3 text-sm font-semibold tracking-wide hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Analyze New Image
                </button>
              </div>
            </div>
          ) : (
            /* Upload Interface */
            <div className="glass-panel rounded-[3rem] p-2 md:p-3 shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-shadow duration-500">
              <div className="bg-gradient-to-b from-white/5 to-transparent rounded-[2.5rem] p-6 md:p-12 border border-white/5">
                <div className="grid lg:grid-cols-5 gap-8 items-center">
                  
                  {/* Left Side: Uploader */}
                  <div className="lg:col-span-3 w-full">
                    <ImageUploader
                      onFileSelect={selectFile}
                      previewUrl={previewUrl}
                      disabled={loading}
                    />
                  </div>

                  {/* Right Side: Action & Info */}
                  <div className="lg:col-span-2 flex flex-col justify-center space-y-6 text-center lg:text-left">
                    <div className="space-y-2 hidden lg:block">
                      <h3 className="text-2xl font-bold text-glass-primary">Ready to Analyze?</h3>
                      <p className="text-sm text-glass-secondary">
                        Our AI processes images in real-time. Supported formats: JPG, PNG, WEBP up to 5MB.
                      </p>
                    </div>

                    <div className="w-full">
                      <AnalyzeButton
                        onClick={analyze}
                        disabled={!selectedFile}
                        loading={loading}
                      />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="pt-8 pb-4 text-center">
          <p className="text-[10px] font-bold text-glass-secondary uppercase tracking-[0.2em] opacity-50 hover:opacity-100 transition-opacity cursor-default">
            Design System • Glassmorphism 2.0
          </p>
        </footer>
      </div>
    </main>
  );
}
