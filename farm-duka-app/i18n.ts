import i18n, { InitOptions } from 'i18next';
import { initReactI18next } from 'react-i18next';

// Initialize with default translations
const resources = {
  en: {
    translation: {
      // Add your translations here
      welcome: 'Welcome to FarmDuka',
      search: 'Search products...',
      featured: 'Featured Products',
      categories: 'Categories',
      add_to_cart: 'Add to Cart',
      view_details: 'View Details',
      // Add more translations as needed
    }
  }
};

const i18nConfig: InitOptions = {
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
};

i18n
  .use(initReactI18next)
  .init(i18nConfig);

export default i18n;
