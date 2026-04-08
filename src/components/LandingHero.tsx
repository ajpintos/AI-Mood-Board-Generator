import { useState } from 'react';
import { motion } from 'framer-motion';

interface LandingHeroProps {
  onSubmit: (concept: string) => void;
  isLoading: boolean;
}

export function LandingHero({ onSubmit, isLoading }: LandingHeroProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center max-w-2xl w-full"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            Mood Board
          </span>
          <br />
          <span className="text-white/90">Generator</span>
        </h1>
        <p className="text-lg text-white/50 mb-12">
          Describe any concept and AI will craft a complete visual identity
        </p>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-500/20 via-pink-500/20 to-amber-500/20 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='e.g. "A meditation app for Gen Z"'
              maxLength={500}
              disabled={isLoading}
              className="relative w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-lg text-white placeholder-white/30 outline-none focus:border-violet-500/50 transition-colors duration-300 disabled:opacity-50"
            />
          </div>

          <motion.button
            type="submit"
            disabled={!input.trim() || isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-violet-500 to-pink-500 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-opacity duration-300 cursor-pointer"
          >
            {isLoading ? 'Generating...' : 'Generate Mood Board'}
          </motion.button>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {['Crypto dashboard', 'Kids learning app', 'Luxury fashion brand', 'Indie game studio'].map((example) => (
            <button
              key={example}
              onClick={() => setInput(example)}
              disabled={isLoading}
              className="px-3 py-1.5 text-xs text-white/40 border border-white/10 rounded-full hover:text-white/70 hover:border-white/20 transition-colors cursor-pointer disabled:opacity-30"
            >
              {example}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
