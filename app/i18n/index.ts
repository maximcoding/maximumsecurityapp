import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import {I18nManager, NativeModules} from "react-native";

import {isIOS} from "../utils";


import translationEN from "./en.json";
import translationHE from "./he.json";
import translationSP from "./sp.json";

export enum LanguageKey {
    english = 'en',
    spanish = 'sp',
    hebrew = 'he',
    french = 'fr',
    germany = 'de',
    rus = 'ru'
}

export const resources = {
    [LanguageKey.english]: {
        translation: translationEN
    },
    [LanguageKey.spanish]: {
        translation: translationSP
    },
    [LanguageKey.hebrew]: {
        translation: translationHE
    }
};

const iosDeviceSettings = NativeModules?.SettingsManager?.settings;
const currentLocale = isIOS ? iosDeviceSettings?.AppleLocale : NativeModules?.I18nManager?.localeIdentifier;
if (currentLocale) {
    I18nManager.allowRTL(true);
}

const fallbackLng = LanguageKey.english;
i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
        compatibilityJSON: "v3",
        lng: I18nManager.isRTL ? LanguageKey.hebrew : fallbackLng,
        resources,
        fallbackLng,
        keySeparator: false, // we do not use keys in form messages.welcome
        interpolation: {
            escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
        }
    });

const isRTL = i18n.dir() !== "ltr";
export {currentLocale, isRTL, i18n, fallbackLng};


