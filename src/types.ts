export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  conditionCode: number;
  time: string;
}

export type Season = 'printemps' | 'été' | 'automne' | 'hiver';

export type HairType = 'lisse' | 'ondulé' | 'bouclé' | 'crépu';
export type HairColor = 'blond' | 'brun' | 'roux' | 'noir' | 'blanc';
export type EyeColor = 'bleu' | 'vert' | 'marron' | 'noisette';
export type SkinTone = 'pâle' | 'bronzé' | 'marron' | 'noir';

export interface ColorPalette {
  colors: string[];
  description: string;
}

export interface OutfitCombination {
  style: string;
  items: string[];
}

export interface FashionAdvice {
  summary: string;
  combinations: OutfitCombination[];
}

export interface SeasonalTheme {
  name: Season;
  colors: string[];
  gradient: string;
  icon: string;
  label: string;
}
