
import React, { useState } from 'react';
import type { ConversionResult } from '../types';

interface OutputDisplayProps {
  result: ConversionResult | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full space-y-4 text-slate-400">
        <svg className="animate-spin h-10 w-10 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="font-semibold">AI is thinking...</p>
        <p className="text-sm">Crafting the perfect emoji blend!</p>
    </div>
);

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
        <div className="text-5xl mb-4">✨</div>
        <h3 className="text-lg font-semibold text-slate-400">Your Result Awaits</h3>
        <p className="max-w-xs">Enter your text, choose an intensity, and click "Emoji-fy!" to see the magic happen.</p>
    </div>
);

const CopyIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);


export const OutputDisplay: React.FC<OutputDisplayProps> = ({ result, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (result?.emojiText) {
      navigator.clipboard.writeText(result.emojiText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }
  if (error) {
    return <div className="flex items-center justify-center h-full p-4 bg-red-900/50 text-red-300 rounded-lg">{error}</div>;
  }
  if (!result) {
    return <Placeholder />;
  }

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="relative flex-grow p-4 bg-slate-900 rounded-lg border border-slate-700">
        <p className="text-lg whitespace-pre-wrap">{result.emojiText}</p>
        <button 
          onClick={handleCopy}
          className="absolute top-2 right-2 p-2 rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
          title="Copy to clipboard"
        >
          <CopyIcon className="w-5 h-5" />
        </button>
        {copied && <div className="absolute top-12 right-2 text-xs bg-green-600 text-white px-2 py-1 rounded-md">Copied!</div>}
      </div>
      <div className="flex-shrink-0 p-4 bg-slate-900 rounded-lg border border-slate-700">
        <h4 className="font-semibold text-cyan-400 mb-3">AI Analysis</h4>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
          <div className="flex items-center">
            <span className="text-slate-400 mr-2 font-medium">Tone:</span>
            <span className="px-3 py-1 text-sm font-semibold text-purple-200 bg-purple-800/50 rounded-full">{result.tone}</span>
          </div>
          <div className="flex items-center">
            <span className="text-slate-400 mr-2 font-medium">Key Emojis:</span>
            <div className="flex space-x-2 text-2xl">
              {result.keyEmojis.map((emoji, index) => (
                <span key={index}>{emoji}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
