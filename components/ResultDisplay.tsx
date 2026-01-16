
import React from 'react';

interface ResultDisplayProps {
  original: string;
  result: string | null;
  isLoading: boolean;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ original, result, isLoading, onReset }) => {
  const downloadImage = () => {
    if (result) {
      const link = document.createElement('a');
      link.href = result;
      link.download = 'colorized-photo.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Original */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">Original B&W</span>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
            <img src={original} alt="Original" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Colorized Result */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-400">Colorized</span>
            {result && !isLoading && (
               <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-2 py-1 text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                Completed
              </span>
            )}
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center gap-4 text-center px-6">
                <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <div>
                  <p className="text-slate-200 font-medium">Restoring Colors...</p>
                  <p className="text-slate-500 text-xs mt-1">Our AI is analyzing light and textures</p>
                </div>
              </div>
            ) : result ? (
              <img src={result} alt="Result" className="w-full h-full object-contain" />
            ) : (
              <div className="text-slate-600 italic">Waiting for processing...</div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <button 
          onClick={onReset}
          className="w-full sm:w-auto px-8 py-3 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all font-medium"
        >
          Upload Different Photo
        </button>
        {result && !isLoading && (
          <button 
            onClick={downloadImage}
            className="w-full sm:w-auto px-10 py-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 transition-all font-semibold shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download High Res
          </button>
        )}
      </div>
    </div>
  );
};
