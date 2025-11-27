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

// Simple translations dictionary
const translations = {
  en: {
    title: 'Image',
    titleSuffix: 'Analyzer',
    subtitle: 'AI-POWERED VISION',
    uploadTitle: 'Drag &',
    uploadSubtitle: 'Drop',
    uploadDesc: 'Upload an image to detect objects, scenes, and details with high precision.',
    footer: 'Kushki Image Analyzer System • 2025',
    analyzeButton: 'Analyze New Image',
    rawInput: 'RAW INPUT',
    dragTitle: 'Drag &',
    dragSubtitle: 'Drop',
    scanNew: 'Scan New Image',
  },
  es: {
    title: 'Analizador',
    titleSuffix: 'Imágenes',
    subtitle: 'VISIÓN POTENCIADA POR IA',
    uploadTitle: 'Arrastra y',
    uploadSubtitle: 'Suelta',
    uploadDesc: 'Sube una imagen para detectar objetos, escenas y detalles con alta precisión.',
    footer: 'Sistema Auténtico Monocromo • 2025',
    analyzeButton: 'Analizar Nueva Imagen',
    rawInput: 'ENTRADA RAW',
    dragTitle: 'Arrastra y',
    dragSubtitle: 'Suelta',
    scanNew: 'Escanear Nueva',
  }
};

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
  const [lang, setLang] = useState<'en' | 'es'>('en');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
      document.documentElement.classList.add('light');
    }
    
    // Load language preference if needed, defaulting to 'en'
    const savedLang = localStorage.getItem('lang') as 'en' | 'es' | null;
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('light');
  };

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'es' : 'en';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  const t = translations[lang];

  return (
    <main className="h-screen w-screen overflow-hidden relative flex flex-col items-center justify-center p-4 transition-colors duration-500 bg-[var(--bg-primary)]">
      
      {/* Organic Background Orbs (Monochrome) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[70vh] h-[70vh] rounded-full blur-[120px] animate-float-slow orb-1 opacity-60 mix-blend-screen" />
        <div className="absolute top-[20%] right-[-15%] w-[60vh] h-[60vh] rounded-full blur-[100px] animate-float-delayed orb-2 opacity-50 mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50vh] h-[50vh] rounded-full blur-[100px] animate-float orb-3 opacity-40 mix-blend-screen" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </div>

      {/* Top Controls: Theme & Language */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        {/* Language Toggle */}
        <button
          onClick={toggleLang}
          className="glass-panel px-4 py-2 rounded-full text-xs font-bold tracking-widest hover:scale-105 transition-transform duration-300 text-[var(--text-primary)] border border-[var(--glass-border)]"
        >
          {lang === 'en' ? 'ES' : 'EN'}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="glass-panel p-3 rounded-full hover:rotate-12 transition-transform duration-300 shadow-lg group border border-[var(--glass-border)]"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <svg className="w-5 h-5 text-[var(--text-primary)]" fill="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-[var(--text-primary)]" fill="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>

      {loading && <LoadingSpinner />}

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center h-full justify-center py-4">
        
        {/* Header - Compact */}
        <header className="text-center relative max-w-2xl mx-auto w-full perspective-1000 mb-6 lg:mb-8 shrink-0">
          <div className="inline-block transform rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="glass-panel px-8 py-4 rounded-2xl border border-[var(--glass-border)] shadow-xl backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--text-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-glass-primary mb-1 relative z-10 drop-shadow-lg">
                {t.title}<span className="font-light italic opacity-70 ml-2">{t.titleSuffix}</span>
              </h1>
              <p className="text-[10px] md:text-xs text-glass-secondary font-medium tracking-[0.3em] mt-1 uppercase">
                {t.subtitle}
              </p>
            </div>
          </div>
        </header>

        {/* Main Content Area - Optimized for No Scroll */}
        <div className="w-full transition-all duration-500 ease-in-out flex-1 flex items-center justify-center max-h-[70vh]">
          {error && (
            <div className="mb-6 max-w-md mx-auto transform -rotate-1 absolute top-20 z-50">
              <ErrorMessage message={error} onDismiss={reset} />
            </div>
          )}

          {result && previewUrl ? (
            <div className="animate-fade-in-up w-full h-full flex flex-col items-center justify-center">
              <div className="transform scale-90 lg:scale-100 origin-center">
                <ResultsDisplay result={result} imageUrl={previewUrl} />
              </div>
              
              <div className="flex justify-center mt-8 transform rotate-1">
                <button
                  onClick={reset}
                  className="glass-button-primary px-8 py-3 rounded-full flex items-center gap-3 text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  {t.scanNew}
                </button>
              </div>
            </div>
          ) : (
            /* Upload Area - Compact Stack Layout */
            <div className="relative w-full max-w-5xl mx-auto perspective-1000 px-4 h-full flex items-center">
              
              {/* Main Container */}
              <div className="glass-panel w-full rounded-[2rem] p-6 md:p-10 shadow-2xl border border-[var(--glass-border)] relative z-10 transform transition-transform hover:scale-[1.005] duration-500">
                <div className="grid lg:grid-cols-12 gap-8 items-center h-full">
                  
                  {/* Text Side (Col 5) */}
                  <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
                    <div className="space-y-2 transform -rotate-1">
                      <h2 className="text-3xl md:text-5xl font-bold text-glass-primary leading-none tracking-tight">
                        {t.dragTitle}<br/>
                        <span className="text-[var(--text-secondary)] font-serif italic">{t.dragSubtitle}</span>
                      </h2>
                      <p className="text-glass-secondary text-sm leading-relaxed font-light max-w-xs mx-auto lg:mx-0">
                        {t.uploadDesc}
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
                  <div className="lg:col-span-7 relative group perspective-1000 flex justify-center h-full min-h-[300px]">
                    <div className="relative w-full h-full transform rotate-1 group-hover:rotate-0 transition-all duration-500 ease-out shadow-2xl rounded-[1.5rem] bg-[var(--glass-card)] overflow-visible">
                      <ImageUploader
                        onFileSelect={selectFile}
                        previewUrl={previewUrl}
                        disabled={loading}
                      />
                      
                      {/* Floating Sticker */}
                      <div className="absolute -top-4 -right-4 glass-sticker px-4 py-1.5 rounded-lg -rotate-6 shadow-xl z-20 animate-float-delayed border border-[var(--text-primary)]/20">
                        <span className="text-[10px] font-bold text-glass-primary tracking-widest">{t.rawInput}</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
              
              {/* Compact Background Layers */}
              <div className="absolute top-2 left-6 w-[calc(100%-3rem)] h-full bg-[var(--glass-card)] rounded-[2rem] -rotate-1 scale-[0.98] opacity-30 border border-[var(--glass-border)] -z-10" />
            </div>
          )}
        </div>

        <footer className="py-4 text-center shrink-0">
          <p className="text-[10px] font-mono text-glass-secondary uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity cursor-default">
            {t.footer}
          </p>
        </footer>
      </div>
    </main>
  );
}
