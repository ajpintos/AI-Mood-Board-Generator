import { motion } from 'framer-motion';

interface VibeKeywordsProps {
  keywords: string[];
  accentColor: string;
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1 },
};

export function VibeKeywords({ keywords, accentColor }: VibeKeywordsProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest">
        Vibe
      </h3>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword, i) => (
          <motion.span
            key={i}
            variants={itemVariants}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            className="px-4 py-2 rounded-full text-sm font-medium border"
            style={{
              borderColor: `${accentColor}40`,
              color: accentColor,
              backgroundColor: `${accentColor}10`,
            }}
          >
            {keyword}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
