
import React from 'react';
import type { Intensity } from '../types';

interface IntensitySelectorProps {
  selected: Intensity;
  onSelect: (intensity: Intensity) => void;
}

const intensities: Intensity[] = ['Subtle', 'Expressive', 'Extreme'];

export const IntensitySelector: React.FC<IntensitySelectorProps> = ({ selected, onSelect }) => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {intensities.map((intensity) => (
        <button
          key={intensity}
          onClick={() => onSelect(intensity)}
          className={`px-4 py-3 text-center font-semibold rounded-lg border-2 transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400
            ${
              selected === intensity
                ? 'bg-cyan-500 border-cyan-500 text-slate-900 shadow-lg scale-105'
                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600 hover:border-slate-500'
            }`}
        >
          {intensity}
        </button>
      ))}
    </div>
  );
};
