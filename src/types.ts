export interface MoodBoardColor {
  hex: string;
  name: string;
  role: 'dominant' | 'accent' | 'background' | 'surface' | 'text' | 'secondary' | 'muted';
}

export interface FontSpec {
  name: string;
  category: string;
  weight: string;
  rationale: string;
}

export interface MoodBoardData {
  colors: MoodBoardColor[];
  fonts: { primary: FontSpec; secondary: FontSpec };
  keywords: string[];
  cssPattern: {
    backgroundImage: string;
    backgroundSize: string;
    backgroundColor: string;
  };
  cardExample: {
    borderRadius: string;
    boxShadow: string;
    padding: string;
    backgroundColor: string;
    textColor: string;
    accentColor: string;
    heading: string;
    body: string;
    buttonText: string;
  };
  conceptSummary: string;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';
