import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import koCommon from '@/locales/ko/common.json';
import koAuth from '@/locales/ko/auth.json';
import enCommon from '@/locales/en/common.json';
import enAuth from '@/locales/en/auth.json';

import { getLang } from '@/utils/storage/lang';

i18n.use(initReactI18next).init({
  resources: {
    ko: { common: koCommon, auth: koAuth },
    en: { common: enCommon, auth: enAuth },
  },
  lng: getLang(),
  fallbackLng: 'ko',
  ns: ['common', 'auth'],
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});

export default i18n;
