'use client';

import { AnalysisResult } from '@/models/image-tag.model';
import { getConfidenceColor, getConfidenceTextColor } from '@/utilities/file.utils';

interface ResultsDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
}

export const ResultsDisplay = ({ result, imageUrl }: ResultsDisplayProps) => {
  return (
    <div className="w-full bg-slate-800/50 rounded-2xl p-6 backdrop-blur-sm border border-slate-700/50">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <svg
          className="w-7 h-7 text-emerald-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Analysis Results
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Image Preview */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
            Analyzed Image
          </h3>
          <div className="rounded-xl overflow-hidden shadow-lg bg-slate-900">
            <img
              src={imageUrl}
              alt="Analyzed"
              className="w-full h-auto max-h-[350px] object-contain"
            />
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
            Detected Tags ({result.tags.length})
          </h3>
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {result.tags.map((tag, index) => (
              <div
                key={`${tag.label}-${index}`}
                className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{tag.label}</span>
                  <span
                    className={`text-sm font-semibold ${getConfidenceTextColor(
                      tag.confidence
                    )}`}
                  >
                    {(tag.confidence * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getConfidenceColor(
                      tag.confidence
                    )} transition-all duration-500 ease-out`}
                    style={{ width: `${tag.confidence * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

