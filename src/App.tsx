import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGenerateMoodBoard } from './hooks/useGenerateMoodBoard';
import { LandingHero } from './components/LandingHero';
import { LoadingState } from './components/LoadingState';
import { MoodBoard } from './components/MoodBoard';
import { Footer } from './components/Footer';

function App() {
  const [concept, setConcept] = useState('');
  const { status, data, error, generate, reset } = useGenerateMoodBoard();

  const handleSubmit = (value: string) => {
    setConcept(value);
    generate(value);
  };

  const handleReset = () => {
    setConcept('');
    reset();
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.div
            key="landing"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <LandingHero onSubmit={handleSubmit} isLoading={false} />
          </motion.div>
        )}

        {status === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingHero onSubmit={handleSubmit} isLoading={true} />
            <LoadingState />
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center px-6"
          >
            <div className="text-center max-w-md">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-red-400 text-2xl">!</span>
              </div>
              <h2 className="text-xl font-semibold text-white/80 mb-2">Something went wrong</h2>
              <p className="text-white/40 mb-8">{error}</p>
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl font-medium bg-white/10 text-white/70 hover:bg-white/15 transition-colors cursor-pointer"
              >
                Try again
              </button>
            </div>
          </motion.div>
        )}

        {status === 'success' && data && (
          <motion.div
            key="moodboard"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <MoodBoard data={data} concept={concept} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
