
import React, { useState, useCallback } from 'react';
import { CampaignState, CampaignInput } from './types';
import { generateCampaignContent, generateCampaignImage } from './services/geminiService';
import InputSection from './components/InputSection';
import ResultSection from './components/ResultSection';

const App: React.FC = () => {
  const [state, setState] = useState<CampaignState>({
    input: null,
    output: null,
    imageUrl: null,
    isGenerating: false,
    isGeneratingImage: false,
    error: null,
  });

  const handleGenerate = async (input: CampaignInput) => {
    setState(prev => ({ 
      ...prev, 
      isGenerating: true, 
      error: null, 
      output: null, 
      imageUrl: null 
    }));

    try {
      // Step 1: Generate Text Content
      const output = await generateCampaignContent(input);
      setState(prev => ({ 
        ...prev, 
        input, 
        output, 
        isGenerating: false,
        isGeneratingImage: true 
      }));

      // Step 2: Generate Image based on text output prompt
      try {
        const imageUrl = await generateCampaignImage(output.imagePrompt);
        setState(prev => ({ 
          ...prev, 
          imageUrl, 
          isGeneratingImage: false 
        }));
      } catch (imgError) {
        console.error("Image generation failed:", imgError);
        setState(prev => ({ 
          ...prev, 
          isGeneratingImage: false,
          error: "Campaign generated, but visual asset creation failed. You can try regenerating it."
        }));
      }

    } catch (err: any) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isGenerating: false, 
        isGeneratingImage: false,
        error: err.message || "An error occurred while generating your campaign." 
      }));
    }
  };

  const handleRegenerateImage = async () => {
    if (!state.output) return;
    setState(prev => ({ ...prev, isGeneratingImage: true, error: null }));
    try {
      const imageUrl = await generateCampaignImage(state.output.imagePrompt);
      setState(prev => ({ ...prev, imageUrl, isGeneratingImage: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, isGeneratingImage: false, error: "Failed to regenerate image." }));
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 mb-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">M</div>
            <span className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">GenAI Marketer</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium text-sm">Dashboard</a>
            <a href="#" className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-indigo-700 transition">New Campaign</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            AI Marketing Campaign Planner
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Design complete, personalized marketing campaigns in seconds. Just tell us about your product.
          </p>
        </div>

        {state.error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-3 animate-pulse">
            <span className="text-xl">⚠️</span>
            <p className="font-medium">{state.error}</p>
          </div>
        )}

        {!state.output && !state.isGenerating ? (
          <InputSection onSubmit={handleGenerate} isLoading={state.isGenerating} />
        ) : state.isGenerating ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="w-20 h-20 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900">Creating Your Campaign...</h3>
              <p className="text-gray-500 mt-2">Gemini is analyzing your product and crafting the perfect strategy.</p>
            </div>
          </div>
        ) : state.output ? (
          <div className="space-y-12">
            <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl">
              <p className="text-sm font-medium text-gray-600">Generated for: <span className="text-gray-900">{state.input?.productName}</span></p>
              <button 
                onClick={() => setState({ ...state, output: null, imageUrl: null })}
                className="text-indigo-600 font-bold text-sm hover:underline"
              >
                Start Over
              </button>
            </div>
            <ResultSection 
              data={state.output} 
              imageUrl={state.imageUrl} 
              isGeneratingImage={state.isGeneratingImage}
              onRegenerateImage={handleRegenerateImage}
            />
          </div>
        ) : null}
      </main>

      {/* Footer / CTA Bar */}
      <footer className="mt-20 border-t border-gray-200 pt-10 px-4 text-center">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-left">
          <div>
            <h4 className="font-bold text-gray-900 mb-4">GenAI Marketer</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering businesses to leverage the full potential of Generative AI for automated marketing excellence.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Features</h4>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>Cross-Channel Copy</li>
              <li>AI Strategy Generation</li>
              <li>Visual Asset Creation</li>
              <li>Audience Persona Matching</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Powered By</h4>
            <p className="text-sm text-gray-500">Google Gemini 3 Flash & 2.5 Flash Image</p>
          </div>
        </div>
        <p className="text-gray-400 text-xs">&copy; 2025 GenAI Marketing Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
