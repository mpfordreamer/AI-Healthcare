import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import landingEn from './locales/landing/en.json';
import landingId from './locales/landing/id.json';
import layoutEn from './locales/layout/en.json';
import layoutId from './locales/layout/id.json';
import optionsEn from './locales/options/en.json';
import optionsId from './locales/options/id.json';
import claimBpjsEn from './locales/claim-bpjs/en.json';
import claimBpjsId from './locales/claim-bpjs/id.json';
import medicalScribeEn from './locales/medical-scribe/en.json';
import medicalScribeId from './locales/medical-scribe/id.json';
import medicalChatbotEn from './locales/medical-chatbot/en.json';
import medicalChatbotId from './locales/medical-chatbot/id.json';
import commonEn from './locales/common/en.json';
import commonId from './locales/common/id.json';
import guideEn from './locales/guide/en.json';
import guideId from './locales/guide/id.json';
import settingsEn from './locales/settings/en.json';
import settingsId from './locales/settings/id.json';

const resources = {
  en: {
    translation: {
      landing: landingEn,
      layout: layoutEn,
      options: optionsEn,
      claimBpjs: claimBpjsEn,
      scribe: medicalScribeEn,
      chatbot: medicalChatbotEn,
      common: commonEn,
      guide: guideEn,
      settings: settingsEn
    }
  },
  id: {
    translation: {
      landing: landingId,
      layout: layoutId,
      options: optionsId,
      claimBpjs: claimBpjsId,
      scribe: medicalScribeId,
      chatbot: medicalChatbotId,
      common: commonId,
      guide: guideId,
      settings: settingsId
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'id', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
