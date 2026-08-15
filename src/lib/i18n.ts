import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import de from '../locales/de.json';
import { getStoredLanguage } from './preferences';

i18n
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, de: { translation: de } },
    lng: getStoredLanguage(),
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

/**
 * Keep <html lang> in step with the UI language.
 *
 * It was hard-coded to "en" in index.html, so with the German UI selected a
 * screen reader still announced everything with English pronunciation rules —
 * "Übung" read as if it were an English word. Search engines use the same
 * attribute to decide what language the page is in.
 */
function syncDocumentLanguage(lng: string) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lng.startsWith('de') ? 'de' : 'en';
}

syncDocumentLanguage(i18n.language);
i18n.on('languageChanged', syncDocumentLanguage);

export default i18n;
