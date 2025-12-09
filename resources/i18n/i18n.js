import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// import dei JSON direttamente
import it from './it/welcome.json';
import fr from './fr/welcome.json';
import de from './de/welcome.json';
import en from './en/welcome.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      it: { translation: it },
      fr: { translation: fr },
      de: { translation: de },
      en: { translation: en },
    },
    fallbackLng: 'it', // lingua di default
    interpolation: { escapeValue: false },
  });

export default i18n;
