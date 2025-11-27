'use client';

import { AnalysisResult } from '@/models/image-tag.model';
import { getConfidenceTextColor } from '@/utilities/file.utils';

interface ResultsDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
}

export const ResultsDisplay = ({ result, imageUrl }: ResultsDisplayProps) => {
  return (
    <div className="relative w-full max-w-5xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* Left: Image (Clean Frame) */}
        <div className="w-full lg:w-1/2 relative group">
          <div className="relative bg-[var(--glass-panel)] backdrop-blur-xl border border-[var(--glass-border)] p-2 rounded-2xl shadow-2xl">
            <div className="relative rounded-xl overflow-hidden bg-[var(--bg-primary)]/10 aspect-[4/3]">
              <img
                src={imageUrl}
                alt="Analyzed content"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right: Tags (Minimalist List) */}
        <div className="w-full lg:w-1/2">
          <div className="flex items-baseline justify-between mb-6 border-b border-[var(--glass-border)] pb-4">
            <h3 className="text-xl font-bold text-glass-primary">Detections</h3>
            <span className="text-xs font-mono text-glass-secondary">{result.tags.length} FOUND</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {result.tags.map((tag, index) => (
              <div
                key={`${tag.label}-${index}`}
                className="glass-sticker px-4 py-2 rounded-lg flex items-center gap-3 group cursor-default"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-sm font-medium text-glass-primary">
                  {tag.label}
                </span>
                <span className={`text-xs font-bold font-mono opacity-60 group-hover:opacity-100 ${getConfidenceTextColor(tag.confidence)}`}>
                  {(tag.confidence * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
