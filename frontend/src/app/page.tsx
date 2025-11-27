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

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center gap-12">
        
        {/* Title in Glass Container */}
        <header className="text-center relative max-w-xl mx-auto w-full">
          <div className="glass-panel rounded-2xl p-8 md:p-10 border border-[var(--glass-border)] shadow-xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-glass-primary mb-2">
              Image Analyzer
          </h1>
            <p className="text-sm md:text-base text-glass-secondary font-medium tracking-wide">
              AI-POWERED RECOGNITION
            </p>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="w-full transition-all duration-500 ease-in-out min-h-[400px]">
          {error && (
            <div className="mb-10 max-w-md mx-auto">
              <ErrorMessage message={error} onDismiss={reset} />
            </div>
          )}

          {result && previewUrl ? (
            <div className="animate-fade-in-up">
              <ResultsDisplay result={result} imageUrl={previewUrl} />
              
              <div className="flex justify-center mt-12">
                <button
                  onClick={reset}
                  className="glass-button-primary px-8 py-3 rounded-full flex items-center gap-3 text-sm font-bold uppercase tracking-wider"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  New Analysis
                </button>
              </div>
            </div>
          ) : (
            /* Upload Area - Minimalist Stack */
            <div className="relative w-full max-w-4xl mx-auto">
              
              {/* Main Card */}
              <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 relative z-10 shadow-2xl">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Text Side */}
                  <div className="space-y-8 order-2 lg:order-1 text-center lg:text-left">
                    <div className="space-y-4">
                      <h2 className="text-3xl font-bold text-glass-primary">
                        Upload
                      </h2>
                      <p className="text-glass-secondary text-sm leading-relaxed">
                        Drag and drop an image to identify objects, scenes, and details.
          </p>
        </div>
                    
                    <div className="w-full max-w-xs mx-auto lg:mx-0">
                      <AnalyzeButton
                        onClick={analyze}
                        disabled={!selectedFile}
                        loading={loading}
                      />
                    </div>
                  </div>

                  {/* Uploader Side */}
                  <div className="order-1 lg:order-2 w-full aspect-square relative">
                    <ImageUploader
                      onFileSelect={selectFile}
                      previewUrl={previewUrl}
                      disabled={loading}
                    />
                  </div>

                </div>
              </div>
              
              {/* Decorative Stacked Layers behind */}
              <div className="absolute top-4 left-4 w-full h-full glass-panel rounded-[2.5rem] -z-10 opacity-50 transform rotate-1"></div>
            </div>
          )}
        </div>

        <footer className="py-8">
          <p className="text-[10px] font-mono text-glass-secondary uppercase tracking-widest opacity-60">
            System v1.0 • 2025
          </p>
        </footer>
        </div>
      </main>
  );
}
