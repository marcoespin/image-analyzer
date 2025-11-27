'use client';

import { AnalysisResult } from '@/models/image-tag.model';
import { getConfidenceTextColor } from '@/utilities/file.utils';

interface ResultsDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
}

export const ResultsDisplay = ({ result, imageUrl }: ResultsDisplayProps) => {
  return (
    <div className="glass-panel rounded-3xl overflow-hidden p-1">
      <div className="bg-black/30 backdrop-blur-md rounded-[20px] p-6 md:p-8">
        
        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
          <h2 className="text-2xl font-light text-white flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
            Analysis Results
          </h2>
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full">
            {result.tags.length} Objects Detected
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Image */}
          <div className="space-y-4">
             <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black/50 group">
               <img
                 src={imageUrl}
                 alt="Analyzed"
                 className="w-full h-auto object-contain max-h-[400px]"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
             </div>
             <p className="text-center text-xs text-white/20 uppercase tracking-widest">Source Image</p>
          </div>

          {/* Tags */}
          <div className="space-y-4">
             <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
               {result.tags.map((tag, index) => (
                 <div
                   key={`${tag.label}-${index}`}
                   className="glass-card glass-card-hover rounded-xl p-4 flex items-center justify-between group"
                   style={{ animationDelay: `${index * 50}ms` }}
                 >
                   <span className="text-white/80 font-light text-lg group-hover:text-white transition-colors">
                     {tag.label}
                   </span>
                   
                   <div className="flex items-center gap-3">
                     <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-white/40 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                         style={{ width: `${tag.confidence * 100}%` }}
                       />
                     </div>
                     <span className={`text-xs font-mono font-bold w-12 text-right ${getConfidenceTextColor(tag.confidence)}`}>
                       {(tag.confidence * 100).toFixed(0)}%
                     </span>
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
