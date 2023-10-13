import i18n from "i18next";
import {initReactI18next} from "react-i18next";
// @ts-ignore
import * as RNLocalize from "react-native-localize";

import translationEN from "./en.json";
import translationHE from "./he.json";

import {NativeModules} from "react-native";
import {isIOS} from "../utils";

export const languages = ['en', 'he'];

export const resources = {
  en: {
    translation: translationEN
  },
  he: {
    translation: translationHE
  }
};


const iosDeviceSettings = NativeModules?.SettingsManager?.settings;
const currentLocale = isIOS ? iosDeviceSettings?.AppleLocale : NativeModules?.I18nManager?.localeIdentifier;
if(currentLocale) {
  console.log(RNLocalize.getLocales());
// const current = getLocales()?.find(item => item.languageCode === currentLocale);
// console.log('currentLocale', current.languageCode);
}

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    compatibilityJSON: "v3",
    resources,
    fallbackLng: 'en',
    keySeparator: false, // we do not use keys in form messages.welcome
    interpolation: {
      escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    }
  });

const isRTL = i18n.dir() !== "ltr";
console.log('isRTL', isRTL);
export {currentLocale, isRTL, i18n};


