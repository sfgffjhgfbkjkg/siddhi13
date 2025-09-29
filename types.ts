
export type Intensity = 'Subtle' | 'Expressive' | 'Extreme';

export interface ConversionResult {
  originalText: string;
  emojiText: string;
  tone: string;
  keyEmojis: string[];
}
