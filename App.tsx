import React, { useState } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import StyleSelector from './components/StyleSelector';
import ResultDisplay from './components/ResultDisplay';
import { AppStep, GenerationState } from './types';
import { generateHeadshot } from './services/geminiService';
import { HEADSHOT_STYLES } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string>('');
  const [selectedStyleName, setSelectedStyleName] = useState<string>('');
  
  const [generationState, setGenerationState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    resultImage: null
  });

  const handleImageSelected = (base64: string, mimeType: string) => {
    setSelectedImage(base64);
    setImageMimeType(mimeType);
    setStep(AppStep.SELECT_STYLE);
  };

  const handleStyleSelected = async (styleId: string, customPrompt?: string) => {
    if (!selectedImage) return;

    const styleOption = HEADSHOT_STYLES.find(s => s.id === styleId);
    const prompt = styleId === 'custom' && customPrompt 
      ? customPrompt 
      : styleOption?.promptModifier || '';
    
    setSelectedStyleName(styleOption?.name || 'Custom Style');
    
    setGenerationState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const generatedImage = await generateHeadshot(selectedImage, imageMimeType, prompt);
      setGenerationState({
        isLoading: false,
        error: null,
        resultImage: generatedImage
      });
      setStep(AppStep.RESULT);
    } catch (error: any) {
      console.error(error);
      setGenerationState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message || "Something went wrong during generation." 
      }));
    }
  };

  const handleReset = () => {
    setStep(AppStep.UPLOAD);
    setSelectedImage(null);
    setGenerationState({
      isLoading: false,
      error: null,
      resultImage: null
    });
  };

  const handleBackToUpload = () => {
    setStep(AppStep.UPLOAD);
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center">
        {step === AppStep.UPLOAD && (
          <UploadSection onImageSelected={handleImageSelected} />
        )}

        {(step === AppStep.SELECT_STYLE || (step === AppStep.RESULT && generationState.isLoading)) && selectedImage && (
          <StyleSelector 
            selectedImage={selectedImage}
            onStyleSelected={handleStyleSelected}
            onBack={handleBackToUpload}
            isGenerating={generationState.isLoading}
          />
        )}

        {step === AppStep.RESULT && generationState.resultImage && selectedImage && (
          <ResultDisplay 
            originalImage={selectedImage}
            generatedImage={generationState.resultImage}
            styleName={selectedStyleName}
            onReset={handleReset}
          />
        )}

        {/* Global Error Toast */}
        {generationState.error && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up">
            <div className="bg-red-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <span>{generationState.error}</span>
              <button 
                onClick={() => setGenerationState(prev => ({ ...prev, error: null }))}
                className="ml-2 opacity-80 hover:opacity-100"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full py-6 text-center text-zinc-600 text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} AI Headshot Studio. Generated images are for demonstration purposes.</p>
      </footer>
    </div>
  );
};

export default App;
