import {MMKV} from "react-native-mmkv";

export const mmkvStorage = new MMKV({
    id: "mmkv-storage",
})

export const navigationStorage = new MMKV({
    id: "navigation-storage",
})

export const zustandStorage = new MMKV({
    id: "zustand-storage",
    encryptionKey: "maximum-security-app-!!33!@@",

})
export const isFirstTimeOpenKey = 'user.isFirstTimeOpen'
export const hideUseCameraKey = 'user.hideUseCamera';

export const dontShowAgainKey = 'user.dontShowAgain';

export const confirmationKey = 'user.confirmation';

export const accountsKey = 'user.accounts';
export const contactsKey = 'user.contracts';
