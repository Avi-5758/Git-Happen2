
import React from 'react';
import { CampaignOutput } from '../types';

interface ResultSectionProps {
  data: CampaignOutput;
  imageUrl: string | null;
  isGeneratingImage: boolean;
  onRegenerateImage: () => void;
}

const ContentCard: React.FC<{ title: string; children: React.ReactNode; icon?: string }> = ({ title, children, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
    <div className="flex items-center gap-3 mb-4">
      {icon && <span className="text-2xl">{icon}</span>}
      <h3 className="text-lg font-bold text-gray-800">{title}</h3>
    </div>
    <div className="text-gray-600 leading-relaxed space-y-3">
      {children}
    </div>
  </div>
);

const ResultSection: React.FC<ResultSectionProps> = ({ data, imageUrl, isGeneratingImage, onRegenerateImage }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Strategy Header */}
      <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-sm font-bold uppercase tracking-widest text-indigo-300 mb-2">The Grand Strategy</h2>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{data.strategy.campaignName}</h1>
        <p className="text-lg text-indigo-100 max-w-3xl mb-6">{data.strategy.keyMessage}</p>
        <div className="flex flex-wrap gap-2">
          {data.strategy.hashtags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-indigo-800 rounded-full text-sm font-medium">
              #{tag.replace('#', '')}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual Asset */}
        <div className="space-y-8">
          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 px-2 flex justify-between items-center">
              Visual Asset
              <button 
                onClick={onRegenerateImage}
                disabled={isGeneratingImage}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
              >
                {isGeneratingImage ? 'Generating...' : 'Regenerate'}
              </button>
            </h3>
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
              {imageUrl ? (
                <img src={imageUrl} alt="Campaign Visual" className="w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                  <div className="animate-pulse mb-4 bg-gray-200 w-full h-full absolute inset-0" />
                  <p className="relative z-10 font-medium">Preparing visual masterpiece...</p>
                </div>
              )}
            </div>
            <div className="mt-4 p-3 bg-gray-50 rounded text-xs text-gray-500 italic">
              AI Prompt: {data.imagePrompt}
            </div>
          </div>

          <ContentCard title="Core Values" icon="💎">
            <ul className="list-disc list-inside">
              {data.strategy.coreValues.map((val, idx) => (
                <li key={idx}>{val}</li>
              ))}
            </ul>
          </ContentCard>

          <ContentCard title="Blog Content" icon="📝">
            <h4 className="font-bold text-gray-900">{data.blogPost.title}</h4>
            <p>{data.blogPost.excerpt}</p>
          </ContentCard>
        </div>

        {/* Channels Copy */}
        <div className="space-y-6">
          <ContentCard title="Email Marketing" icon="📧">
            <div className="p-3 bg-gray-50 rounded border border-gray-100 mb-2">
              <span className="text-xs font-bold text-gray-400 uppercase mr-2">Subject:</span>
              <span className="text-gray-900 font-medium">{data.email.subject}</span>
            </div>
            <p className="whitespace-pre-wrap text-sm">{data.email.body}</p>
          </ContentCard>

          <ContentCard title="Social Media" icon="📱">
            <div className="space-y-4">
              <div className="border-l-4 border-pink-500 pl-4">
                <span className="text-xs font-bold text-pink-500 uppercase block mb-1">Instagram</span>
                <p className="text-sm">{data.socialMedia.instagram}</p>
              </div>
              <div className="border-l-4 border-blue-400 pl-4">
                <span className="text-xs font-bold text-blue-400 uppercase block mb-1">Twitter / X</span>
                <p className="text-sm">{data.socialMedia.twitter}</p>
              </div>
              <div className="border-l-4 border-indigo-700 pl-4">
                <span className="text-xs font-bold text-indigo-700 uppercase block mb-1">LinkedIn</span>
                <p className="text-sm">{data.socialMedia.linkedin}</p>
              </div>
            </div>
          </ContentCard>

          <ContentCard title="Paid Ads" icon="💰">
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 rounded border border-blue-100">
                <span className="text-xs font-bold text-blue-600 uppercase block mb-1">Google Search Ad</span>
                <p className="text-sm text-gray-800">{data.adCopy.googleAds}</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded border border-indigo-100">
                <span className="text-xs font-bold text-indigo-600 uppercase block mb-1">Facebook Feed Ad</span>
                <p className="text-sm text-gray-800">{data.adCopy.facebookAds}</p>
              </div>
            </div>
          </ContentCard>
        </div>
      </div>
    </div>
  );
};

export default ResultSection;
