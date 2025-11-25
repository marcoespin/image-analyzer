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
    <main className="min-h-screen bg-slate-900 bg-grid-pattern">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Loading overlay */}
      {loading && <LoadingSpinner />}

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-300 text-sm mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Powered by OpenAI GPT-4o Vision
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent animate-gradient">
              Image Analyzer
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Upload an image and let our AI analyze its content. Get detailed tags with confidence scores in seconds.
          </p>
        </header>

        {/* Main content */}
        <div className="space-y-6">
          {/* Error message */}
          {error && (
            <ErrorMessage
              message={error}
              onDismiss={reset}
            />
          )}

          {/* Results */}
          {result && previewUrl && (
            <ResultsDisplay result={result} imageUrl={previewUrl} />
          )}

          {/* Upload section */}
          {!result && (
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
              <ImageUploader
                onFileSelect={selectFile}
                previewUrl={previewUrl}
                disabled={loading}
              />

              <div className="mt-6">
                <AnalyzeButton
                  onClick={analyze}
                  disabled={!selectedFile}
                  loading={loading}
                />
              </div>
            </div>
          )}

          {/* Reset button when showing results */}
          {result && (
            <button
              onClick={reset}
              className="w-full py-3 px-6 rounded-xl border border-slate-600 text-slate-300 font-medium hover:bg-slate-800 hover:border-slate-500 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Analyze Another Image
            </button>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>
            Built with Next.js, Tailwind CSS, and OpenAI API
          </p>
        </footer>
      </div>
    </main>
  );
}
