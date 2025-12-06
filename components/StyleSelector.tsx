import React, { useState } from 'react';
import { HEADSHOT_STYLES } from '../constants';
import { StyleOption } from '../types';

interface StyleSelectorProps {
  selectedImage: string;
  onStyleSelected: (styleId: string, customPrompt?: string) => void;
  onBack: () => void;
  isGenerating: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedImage, onStyleSelected, onBack, isGenerating }) => {
  const [activeStyleId, setActiveStyleId] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');

  const handleGenerate = () => {
    if (!activeStyleId) return;
    if (activeStyleId === 'custom' && !customPrompt.trim()) return;
    
    onStyleSelected(activeStyleId, customPrompt);
  };

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Preview Card */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
            <img 
              src={selectedImage} 
              alt="Preview" 
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 backdrop-blur-md mb-2 border border-indigo-500/30">
                Original
              </span>
              <p className="text-sm text-zinc-400">Select a style to transform this image.</p>
            </div>
          </div>
          <button
            onClick={onBack}
            disabled={isGenerating}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10 disabled:opacity-50"
          >
            ← Choose different photo
          </button>
        </div>

        {/* Right: Style Grid */}
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl font-bold text-white mb-6">Choose your professional look</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {HEADSHOT_STYLES.map((style) => (
              <div
                key={style.id}
                onClick={() => !isGenerating && setActiveStyleId(style.id)}
                className={`group relative flex cursor-pointer flex-col gap-3 rounded-xl border p-4 transition-all duration-200
                  ${activeStyleId === style.id 
                    ? 'border-indigo-500 bg-indigo-950/20 ring-1 ring-indigo-500' 
                    : 'border-white/10 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-800'
                  } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{style.icon}</span>
                  <h3 className="font-semibold text-white">{style.name}</h3>
                </div>
                <p className="text-sm text-zinc-400">{style.description}</p>
                
                {/* Visual indicator of style mood */}
                <div className={`absolute right-4 top-4 h-2 w-2 rounded-full bg-gradient-to-br ${style.previewColor}`} />
              </div>
            ))}
          </div>

          {activeStyleId === 'custom' && (
            <div className="mb-8 animate-fade-in-up">
              <label htmlFor="custom-prompt" className="mb-2 block text-sm font-medium text-zinc-300">
                Describe your desired result
              </label>
              <textarea
                id="custom-prompt"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="E.g., A vintage 1950s cinematic portrait with warm lighting..."
                className="w-full rounded-xl border border-white/10 bg-zinc-900 p-4 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                rows={3}
                disabled={isGenerating}
              />
            </div>
          )}

          <div className="sticky bottom-4 z-10">
            <button
              onClick={handleGenerate}
              disabled={!activeStyleId || (activeStyleId === 'custom' && !customPrompt.trim()) || isGenerating}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 py-4 text-lg font-bold text-white shadow-lg shadow-indigo-900/20 transition-all hover:shadow-indigo-900/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none
                ${isGenerating ? 'animate-pulse' : 'hover:scale-[1.02]'}`}
            >
              {isGenerating ? (
                <>
                  <svg className="h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Headshot...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.576-2.576l.813-2.846A.75.75 0 019 4.5zM9 15a.75.75 0 01.75.75v1.5h1.5a.75.75 0 010 1.5h-1.5v1.5a.75.75 0 01-1.5 0v-1.5h-1.5a.75.75 0 010-1.5h1.5v-1.5A.75.75 0 019 15z" clipRule="evenodd" />
                  </svg>
                  Generate Headshot
                </>
              )}
            </button>
            <div className="mt-2 text-center text-xs text-zinc-500">
               Usually takes 10-20 seconds.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleSelector;
