export interface Option {
  text: string;
  score: number;
}

export interface Question {
  id: number;
  scenario: string;
  options: [Option, Option, Option];
}

export interface AnimalResult {
  name: string;
  range: [number, number]; // min (inclusive), max (inclusive)
  imageUrl: string;
  diagnosis: string; // Core Diagnosis
  warning: string; // Isekai Warning (Cortisol/GABA)
  solution: string; // Product Solution
  bestFriend: string; // Social sharing element
  cta: string; // Zero risk CTA
}

export type ScreenState = 'landing' | 'quiz' | 'analyzing' | 'result' | 'marketing';

export interface MarketingAssets {
  adCopy: string;
  promoTagline: string;
}