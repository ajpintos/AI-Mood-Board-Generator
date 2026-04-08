const loadedFonts = new Set<string>();

export function loadGoogleFonts(fontNames: string[]) {
  const newFonts = fontNames.filter((f) => !loadedFonts.has(f));
  if (newFonts.length === 0) return;

  const families = newFonts
    .map((name) => `family=${name.replace(/\s+/g, '+')}:wght@300;400;500;600;700`)
    .join('&');

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
  document.head.appendChild(link);

  newFonts.forEach((f) => loadedFonts.add(f));
}
