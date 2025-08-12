import { I18n } from 'i18n-js';

// --- PATHS CORRECTED ---
// We now tell the file to look inside the 'app' folder
import en from './app/translations/en.json';
import hi from './app/translations/hi.json';
import mr from './app/translations/mr.json';

const i18n = new I18n({
  en,
  hi,
  mr,
});

// Set the default language of the app
i18n.defaultLocale = 'en';
i18n.locale = 'en';

// Allow fallback to English if a translation is missing
i18n.enableFallback = true;

export default i18n;
