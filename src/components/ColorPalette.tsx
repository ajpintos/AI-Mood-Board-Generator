import { useState } from 'react';
import { motion } from 'framer-motion';
import type { MoodBoardColor } from '../types';

interface ColorPaletteProps {
  colors: MoodBoardColor[];
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

export function ColorPalette({ colors }: ColorPaletteProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyHex = (hex: string, index: number) => {
    navigator.clipboard.writeText(hex);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest">
        Color Palette
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2">
        {colors.map((color, i) => (
          <motion.button
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => copyHex(color.hex, i)}
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer text-left"
          >
            <div
              className="w-10 h-10 rounded-lg shrink-0 ring-1 ring-white/10"
              style={{ backgroundColor: color.hex }}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-white/80 truncate">
                {copiedIndex === i ? 'Copied!' : color.name}
              </p>
              <p className="text-xs text-white/40 font-mono">
                {color.hex}
                <span className="ml-2 text-white/20">{color.role}</span>
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
