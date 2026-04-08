import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { FontSpec } from '../types';
import { loadGoogleFonts } from '../lib/fonts';

interface TypographyShowcaseProps {
  fonts: { primary: FontSpec; secondary: FontSpec };
}

export function TypographyShowcase({ fonts }: TypographyShowcaseProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadGoogleFonts([fonts.primary.name, fonts.secondary.name]);
    document.fonts.ready.then(() => setLoaded(true));
  }, [fonts]);

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest">
        Typography
      </h3>
      <div className="space-y-4">
        <motion.div
          className="p-5 rounded-xl bg-white/5"
          style={{ opacity: loaded ? 1 : 0.5, transition: 'opacity 0.3s' }}
        >
          <p className="text-xs text-white/30 mb-2 font-mono">
            {fonts.primary.name} · {fonts.primary.weight} · {fonts.primary.category}
          </p>
          <p
            className="text-3xl text-white/90 leading-tight"
            style={{ fontFamily: `'${fonts.primary.name}', sans-serif`, fontWeight: fonts.primary.weight }}
          >
            The quick brown fox jumps over the lazy dog
          </p>
          <p className="text-xs text-white/30 mt-3">{fonts.primary.rationale}</p>
        </motion.div>

        <motion.div
          className="p-5 rounded-xl bg-white/5"
          style={{ opacity: loaded ? 1 : 0.5, transition: 'opacity 0.3s' }}
        >
          <p className="text-xs text-white/30 mb-2 font-mono">
            {fonts.secondary.name} · {fonts.secondary.weight} · {fonts.secondary.category}
          </p>
          <p
            className="text-lg text-white/70 leading-relaxed"
            style={{ fontFamily: `'${fonts.secondary.name}', sans-serif`, fontWeight: fonts.secondary.weight }}
          >
            Typography is the art and technique of arranging type to make written language legible, readable, and appealing when displayed.
          </p>
          <p className="text-xs text-white/30 mt-3">{fonts.secondary.rationale}</p>
        </motion.div>
      </div>
    </div>
  );
}
