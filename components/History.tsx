
import React from 'react';
import type { ConversionResult } from '../types';

interface HistoryProps {
  history: ConversionResult[];
  onSelect: (result: ConversionResult) => void;
}

const HistoryIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const History: React.FC<HistoryProps> = ({ history, onSelect }) => {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="p-6 bg-slate-800/50 rounded-2xl shadow-2xl border border-slate-700">
      <h2 className="flex items-center text-xl font-semibold text-cyan-400 mb-4">
        <HistoryIcon className="w-6 h-6 mr-2" />
        Recent Conversions
      </h2>
      <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item)}
            className="w-full text-left p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <p className="truncate text-slate-300">
              <span className="font-semibold text-slate-100">Original:</span> {item.originalText}
            </p>
            <p className="truncate text-slate-400 mt-1">
              <span className="font-semibold text-slate-200">Emoji-fied:</span> {item.emojiText}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
