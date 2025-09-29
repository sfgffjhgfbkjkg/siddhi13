
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
          Emoji-fy AI
        </span>
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
        Transform your text into expressive emoji-powered messages. An innovative leap for your final year project.
      </p>
    </header>
  );
};
