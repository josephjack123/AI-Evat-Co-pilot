import { en } from '../translations/en';
import { twi } from '../translations/twi';

export type TranslationKey = keyof typeof en;

const translations = {
  en,
  twi,
};

let currentLanguage = 'en';

export const setLanguage = (language: 'en' | 'twi') => {
  currentLanguage = language;
};

export const t = (key: TranslationKey): string => {
  return translations[currentLanguage as keyof typeof translations][key] || key;
};

export const getCurrentLanguage = () => currentLanguage;

export const getAvailableLanguages = () => [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'twi', name: 'Twi', nativeName: 'Twi' },
];