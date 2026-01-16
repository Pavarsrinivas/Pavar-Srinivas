
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { Uploader } from './components/Uploader';
import { ResultDisplay } from './components/ResultDisplay';
import { colorizeImage } from './services/gemini';
import { ImageState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<ImageState>({
    original: null,
    result: null,
    loading: false,
    error: null,
  });

  const handleUpload = useCallback(async (base64: string) => {
    setState(prev => ({ 
      ...prev, 
      original: base64, 
      loading: true, 
      error: null,
      result: null // Clear previous result
    }));

    try {
      const colorizedBase64 = await colorizeImage(base64);
      setState(prev => ({ 
        ...prev, 
        result: colorizedBase64, 
        loading: false 
      }));
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: err.message || 'Something went wrong during colorization.' 
      }));
    }
  }, []);

  const reset = () => {
    setState({
      original: null,
      result: null,
      loading: false,
      error: null,
    });
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Bring your <span className="text-indigo-500">History</span> to Life
          </h2>
          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Upload vintage photos and witness the magic as our AI restores 
            natural colors in seconds. Preserve your memories in full spectrum.
          </p>
        </div>

        {/* Error Message */}
        {state.error && (
          <div className="max-w-2xl mx-auto p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center flex items-center justify-center gap-3">
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{state.error}</span>
            <button 
              onClick={() => setState(p => ({ ...p, error: null }))}
              className="ml-auto text-red-400 hover:text-red-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Main Interaction Area */}
        <div className="relative">
          {!state.original ? (
            <Uploader onUpload={handleUpload} isLoading={state.loading} />
          ) : (
            <ResultDisplay 
              original={state.original} 
              result={state.result} 
              isLoading={state.loading} 
              onReset={reset}
            />
          )}
        </div>

        {/* Features / Social Proof */}
        {!state.original && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            {[
              {
                title: "Skin Tone Mapping",
                description: "Our AI accurately predicts natural skin tones based on complex texture analysis.",
                icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              },
              {
                title: "Historical Context",
                description: "Recognizes objects from the past to apply historically accurate pigments.",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              },
              {
                title: "High Fidelity",
                description: "Maintains original image sharpness while adding vibrant, depth-filled colors.",
                icon: "M9 12l2 2 4-4m5.618-4.016A3.323 3.323 0 0010.605 7.04a3.323 3.323 0 00-5.141 5.823 3.323 3.323 0 005.141 5.823 3.323 3.323 0 005.141-5.823z"
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-200 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
