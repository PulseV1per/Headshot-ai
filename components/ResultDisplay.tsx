import React, { useState } from 'react';

interface ResultDisplayProps {
  originalImage: string;
  generatedImage: string;
  styleName: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage, styleName, onReset }) => {
  const [activeTab, setActiveTab] = useState<'generated' | 'original' | 'compare'>('generated');
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${generatedImage}`;
    link.download = `headshot-${styleName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Here is your new headshot!</h2>
        <p className="text-zinc-400">Style applied: <span className="text-indigo-400">{styleName}</span></p>
      </div>

      <div className="bg-zinc-900/50 rounded-3xl p-6 border border-white/5 backdrop-blur-sm">
        {/* Toggle Controls */}
        <div className="flex justify-center mb-6">
          <div className="bg-zinc-950 p-1 rounded-xl flex gap-1 border border-white/10">
            {(['generated', 'compare', 'original'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${activeTab === tab 
                    ? 'bg-zinc-800 text-white shadow-lg' 
                    : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Image Display Area */}
        <div className="relative aspect-[4/5] md:aspect-video w-full overflow-hidden rounded-2xl bg-zinc-950 border border-white/10 shadow-2xl">
          {activeTab === 'generated' && (
            <img 
              src={`data:image/png;base64,${generatedImage}`} 
              alt="Generated Headshot" 
              className="h-full w-full object-contain animate-fade-in" 
            />
          )}
          {activeTab === 'original' && (
             <img 
             src={originalImage} 
             alt="Original Selfie" 
             className="h-full w-full object-contain animate-fade-in" 
           />
          )}
          {activeTab === 'compare' && (
            <div className="flex h-full w-full">
              <div className="w-1/2 h-full border-r border-white/20 relative overflow-hidden group">
                 <img 
                  src={originalImage} 
                  alt="Original" 
                  className="absolute inset-0 h-full w-full object-cover object-left" 
                />
                <span className="absolute top-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-md">Original</span>
              </div>
              <div className="w-1/2 h-full relative overflow-hidden">
                <img 
                  src={`data:image/png;base64,${generatedImage}`} 
                  alt="Generated" 
                  className="absolute inset-0 h-full w-full object-cover object-right" 
                />
                <span className="absolute top-4 right-4 bg-indigo-600/80 text-white text-xs px-2 py-1 rounded backdrop-blur-md">Result</span>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <button
            onClick={onReset}
            className="px-6 py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors"
          >
            Start Over
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/20 hover:shadow-indigo-900/40"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 9.75V19.5m0 0L7.5 15m4.5 4.5l4.5-4.5" />
            </svg>
            Download HD Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
