
import React, { useCallback } from 'react';

interface UploaderProps {
  onUpload: (base64: string) => void;
  isLoading: boolean;
}

export const Uploader: React.FC<UploaderProps> = ({ onUpload, isLoading }) => {
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        onUpload(result);
      };
      reader.readAsDataURL(file);
    }
  }, [onUpload]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <label 
        htmlFor="photo-upload"
        className={`relative group block cursor-pointer border-2 border-dashed rounded-3xl p-12 text-center transition-all ${
          isLoading 
            ? 'border-slate-800 pointer-events-none opacity-50' 
            : 'border-slate-700 hover:border-indigo-500 hover:bg-indigo-500/5'
        }`}
      >
        <input 
          id="photo-upload"
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange}
          disabled={isLoading}
        />
        
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 text-slate-400 group-hover:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2 text-slate-200">Upload your B&W photo</h2>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">
            Drag and drop or click to browse. Supports JPG, PNG, and WebP.
          </p>
        </div>
      </label>
      
      <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-slate-500 font-medium">
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Instant Colorization
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          AI-Powered Precision
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          High Resolution Output
        </span>
      </div>
    </div>
  );
};
