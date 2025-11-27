'use client';

import { useAnalyzeImage } from '@/hooks/useAnalyzeImage';
import {
  ImageUploader,
  AnalyzeButton,
  LoadingSpinner,
  ResultsDisplay,
  ErrorMessage,
} from '@/components';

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

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </div>

      {/* Loading Overlay */}
      {loading && <LoadingSpinner />}

      <div className="relative z-10 w-full max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <span className="text-xs font-medium text-white/60 tracking-wider uppercase">Powered by OpenAI GPT-4o</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
            Image <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white/80 to-white/20">Analyzer</span>
          </h1>
          
          <p className="text-lg text-white/40 max-w-xl mx-auto font-light leading-relaxed">
            Upload an image to extract detailed insights, tags, and confidence scores using advanced AI vision.
          </p>
        </header>

        {/* Main Content Area */}
        <div className="w-full">
          {error && (
            <div className="mb-6 animate-fade-in-down">
              <ErrorMessage message={error} onDismiss={reset} />
            </div>
          )}

          {result && previewUrl ? (
            <div className="space-y-8 animate-fade-in-up">
              <ResultsDisplay result={result} imageUrl={previewUrl} />
              
              <div className="flex justify-center">
                <button
                  onClick={reset}
                  className="glass-button px-8 py-3 rounded-full flex items-center gap-2 group hover:border-white/30"
                >
                  <svg className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span className="text-sm font-medium">Analyze Another Image</span>
                </button>
              </div>
            </div>
          ) : (
            /* Upload Card */
            <div className="glass-panel rounded-3xl p-1.5">
              <div className="bg-black/40 rounded-[22px] p-6 md:p-10 border border-white/5 backdrop-blur-sm">
                <ImageUploader
                  onFileSelect={selectFile}
                  previewUrl={previewUrl}
                  disabled={loading}
                />

                <div className="mt-8 flex justify-center w-full max-w-xs mx-auto">
                  <AnalyzeButton
                    onClick={analyze}
                    disabled={!selectedFile}
                    loading={loading}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="pt-12 text-center">
          <p className="text-xs text-white/20 uppercase tracking-widest font-light">
            Dark Glassmorphism UI Concept
          </p>
        </footer>
      </div>
    </main>
  );
}
