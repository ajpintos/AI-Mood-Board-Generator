import type { MoodBoardData } from '../types';

interface PatternPreviewProps {
  cssPattern: MoodBoardData['cssPattern'];
  conceptSummary: string;
}

export function PatternPreview({ cssPattern, conceptSummary }: PatternPreviewProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest">
        Pattern & Texture
      </h3>
      <div
        className="rounded-2xl p-8 min-h-48 flex items-end ring-1 ring-white/10"
        style={{
          backgroundImage: cssPattern.backgroundImage,
          backgroundSize: cssPattern.backgroundSize,
          backgroundColor: cssPattern.backgroundColor,
        }}
      >
        <p className="text-sm text-white/60 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2">
          {conceptSummary}
        </p>
      </div>
    </div>
  );
}
