'use client';

import { AnalysisResult } from '@/models/image-tag.model';
import { getConfidenceTextColor } from '@/utilities/file.utils';

interface ResultsDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
}

export const ResultsDisplay = ({ result, imageUrl }: ResultsDisplayProps) => {
  return (
    <div className="glass-panel rounded-[2.5rem] p-2 md:p-3 overflow-hidden shadow-2xl">
      <div className="bg-gradient-to-br from-white/5 to-transparent rounded-[2rem] p-6 md:p-8 border border-white/5">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-glass pb-6">
          <div>
            <h2 className="text-3xl font-bold text-glass-primary tracking-tight">Analysis Report</h2>
            <p className="text-sm text-glass-secondary mt-1">AI-generated insights</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-4 py-2 rounded-full glass-card text-xs font-bold uppercase tracking-widest text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              {result.tags.length} detections
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Image Visualization */}
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
             <div className="relative rounded-[1.8rem] overflow-hidden shadow-2xl bg-black/20 aspect-[4/3] flex items-center justify-center border border-white/10">
               <img
                 src={imageUrl}
                 alt="Analyzed"
                 className="w-full h-full object-contain p-2"
               />
               
               {/* Overlay Badge */}
               <div className="absolute top-4 right-4 glass-panel px-3 py-1 rounded-full text-[10px] font-mono text-white/60">
                 SRC: RAW_IMG
               </div>
             </div>
          </div>

          {/* Right Column: Data Tags */}
          <div className="flex flex-col h-full">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-sm font-bold text-glass-secondary uppercase tracking-widest">Confidence Metrics</h3>
             </div>
             
             <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2 flex-1">
               {result.tags.map((tag, index) => (
                 <div
                   key={`${tag.label}-${index}`}
                   className="glass-card hover:bg-white/10 rounded-xl p-4 transition-all duration-300 group relative overflow-hidden"
                   style={{ animationDelay: `${index * 50}ms` }}
                 >
                   {/* Background Progress Bar (Subtle) */}
                   <div 
                     className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                     style={{ width: `${tag.confidence * 100}%` }}
                   />

                   <div className="relative flex items-center justify-between z-10">
                     <div className="flex items-center gap-3">
                       <span className="w-1.5 h-1.5 rounded-full bg-violet-400/50 group-hover:bg-violet-400 group-hover:shadow-[0_0_8px_rgba(167,139,250,0.6)] transition-all" />
                       <span className="text-glass-primary font-medium text-lg tracking-wide">
                         {tag.label}
                       </span>
                     </div>
                     
                     <div className="flex flex-col items-end">
                       <span className={`text-sm font-bold font-mono ${getConfidenceTextColor(tag.confidence)}`}>
                         {(tag.confidence * 100).toFixed(1)}%
                       </span>
                     </div>
                   </div>
                   
                   {/* Bottom Progress Line */}
                   <div className="absolute bottom-0 left-0 h-0.5 bg-violet-500/20 w-full mt-2">
                      <div 
                        className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_10px_currentColor]"
                        style={{ width: `${tag.confidence * 100}%` }}
                      />
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
