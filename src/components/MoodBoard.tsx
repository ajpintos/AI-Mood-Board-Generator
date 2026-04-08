import { motion } from 'framer-motion';
import type { MoodBoardData } from '../types';
import { ColorPalette } from './ColorPalette';
import { TypographyShowcase } from './TypographyShowcase';
import { VibeKeywords } from './VibeKeywords';
import { PatternPreview } from './PatternPreview';
import { CardExample } from './CardExample';

interface MoodBoardProps {
  data: MoodBoardData;
  concept: string;
  onReset: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

export function MoodBoard({ data, concept, onReset }: MoodBoardProps) {
  const accentColor = data.colors.find((c) => c.role === 'accent')?.hex ?? data.colors[1]?.hex ?? '#8b5cf6';

  return (
    <div className="min-h-screen px-4 sm:px-6 py-12 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
      >
        <div>
          <p className="text-sm text-white/30 uppercase tracking-widest mb-1">Mood Board</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white/90">{concept}</h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReset}
          className="px-5 py-2.5 rounded-xl text-sm font-medium border border-white/10 text-white/50 hover:text-white/80 hover:border-white/20 transition-colors cursor-pointer"
        >
          Try another
        </motion.button>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Left column: Colors */}
        <motion.div variants={sectionVariants}>
          <ColorPalette colors={data.colors} />
        </motion.div>

        {/* Center column: Typography + Keywords */}
        <motion.div variants={sectionVariants} className="space-y-6">
          <TypographyShowcase fonts={data.fonts} />
          <VibeKeywords keywords={data.keywords} accentColor={accentColor} />
        </motion.div>

        {/* Right column: Pattern + Card */}
        <motion.div variants={sectionVariants} className="space-y-6">
          <PatternPreview cssPattern={data.cssPattern} conceptSummary={data.conceptSummary} />
          <CardExample card={data.cardExample} fonts={data.fonts} />
        </motion.div>
      </motion.div>
    </div>
  );
}
