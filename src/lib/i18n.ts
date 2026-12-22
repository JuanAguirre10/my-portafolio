import { en, type Dictionary } from '@/locales/en';
import { es } from '@/locales/es';

export type Locale = 'en' | 'es';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'portfolio-lang';

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  es,
};
