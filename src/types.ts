export type DuaKind = 'quranic' | 'daily';

export type CategoryId =
  | 'morning-evening'
  | 'quranic-rabbana'
  | 'prayer-masjid'
  | 'forgiveness'
  | 'protection'
  | 'daily-routine'
  | 'health-shifa'
  | 'guidance-rizq';

export interface DuaCategory {
  id: CategoryId;
  index: string;
  name: string;
  urduName: string;
  romanSubtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface DuaItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  urduTitle: string;
  category: CategoryId;
  kind: DuaKind;
  arabic: string;
  romanUrdu: string;
  urdu: string;
  english: string;
  reference: string;
  repeatCount: number;
  repeatLabel: string;
  occasion: string;
  virtue: string;
  keywords: string[];
}

export interface DhikrItem {
  id: string;
  arabic: string;
  romanUrdu: string;
  urdu: string;
  english: string;
  defaultTarget: number;
  reference: string;
}

export interface ReadingPrefs {
  showRomanUrdu: boolean;
  showUrdu: boolean;
  showEnglish: boolean;
  arabicScale: 'sm' | 'md' | 'lg';
}
