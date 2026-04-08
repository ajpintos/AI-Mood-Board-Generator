import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  'Analyzing your concept...',
  'Crafting color palette...',
  'Selecting typography...',
  'Designing patterns...',
  'Composing the vibe...',
];

export function LoadingState() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-4xl">
        {/* Skeleton grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl bg-white/5 animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>

        {/* Rotating message */}
        <div className="text-center h-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-white/40 text-lg"
            >
              {messages[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
