
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TextInput } from './components/TextInput';
import { IntensitySelector } from './components/IntensitySelector';
import { OutputDisplay } from './components/OutputDisplay';
import { History } from './components/History';
import { convertTextToEmoji } from './services/geminiService';
import type { ConversionResult, Intensity } from './types';
import { DEFAULT_TEXT } from './constants';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>(DEFAULT_TEXT);
  const [intensity, setIntensity] = useState<Intensity>('Expressive');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ConversionResult[]>([]);

  const handleConvert = useCallback(async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to convert.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const conversionResult = await convertTextToEmoji(inputText, intensity);
      setResult(conversionResult);
      setHistory(prevHistory => [conversionResult, ...prevHistory].slice(0, 5)); // Keep last 5
    } catch (e) {
      console.error(e);
      setError('Failed to connect with the AI. Please check your API key or try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [inputText, intensity]);

  const handleHistorySelect = (selectedResult: ConversionResult) => {
    setResult(selectedResult);
    // Note: We don't set the input text from history to avoid confusion.
    // The user can see the result and copy it.
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6 p-6 bg-slate-800/50 rounded-2xl shadow-2xl border border-slate-700">
              <h2 className="text-xl font-semibold text-cyan-400">1. Your Text</h2>
              <TextInput value={inputText} onChange={setInputText} />
              <h2 className="text-xl font-semibold text-cyan-400 pt-4">2. Emoji-fication Intensity</h2>
              <IntensitySelector selected={intensity} onSelect={setIntensity} />
              <button
                onClick={handleConvert}
                disabled={isLoading}
                className="w-full mt-4 py-3 px-6 text-lg font-bold text-white rounded-lg transition-all duration-300 ease-in-out bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {isLoading ? '🤖 Analyzing...' : '✨ Emoji-fy!'}
              </button>
            </div>
            <div className="p-6 bg-slate-800/50 rounded-2xl shadow-2xl border border-slate-700">
              <h2 className="text-xl font-semibold text-cyan-400 mb-6">3. AI-Powered Result</h2>
              <OutputDisplay result={result} isLoading={isLoading} error={error} />
            </div>
          </div>
          <History history={history} onSelect={handleHistorySelect} />
        </main>
      </div>
      <footer className="w-full max-w-4xl mx-auto text-center py-6 mt-8 text-slate-500 text-sm">
        <p>A B.Tech Final Year Project Concept by Innovative Engineers.</p>
        <p>Powered by Google Gemini & React.</p>
      </footer>
    </div>
  );
};

export default App;
