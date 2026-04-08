import type { MoodBoardData, FontSpec } from '../types';

interface CardExampleProps {
  card: MoodBoardData['cardExample'];
  fonts: { primary: FontSpec; secondary: FontSpec };
}

export function CardExample({ card, fonts }: CardExampleProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest">
        Component Preview
      </h3>
      <div
        className="overflow-hidden"
        style={{
          borderRadius: card.borderRadius,
          boxShadow: card.boxShadow,
          padding: card.padding,
          backgroundColor: card.backgroundColor,
        }}
      >
        <h4
          className="text-2xl font-bold mb-3"
          style={{
            color: card.textColor,
            fontFamily: `'${fonts.primary.name}', sans-serif`,
            fontWeight: fonts.primary.weight,
          }}
        >
          {card.heading}
        </h4>
        <p
          className="mb-6 leading-relaxed"
          style={{
            color: `${card.textColor}cc`,
            fontFamily: `'${fonts.secondary.name}', sans-serif`,
          }}
        >
          {card.body}
        </p>
        <button
          className="px-6 py-3 rounded-lg font-semibold text-sm transition-transform hover:scale-105"
          style={{
            backgroundColor: card.accentColor,
            color: card.backgroundColor,
          }}
        >
          {card.buttonText}
        </button>
      </div>
    </div>
  );
}
