import {Platform} from 'react-native';
const AsyncStorage = require('@react-native-async-storage/async-storage').default;

if (Platform.OS === 'windows') {
}

// AsyncStorage.clear();

class Storage {
    private prefix: string;

    constructor(prefix: string) {
        this.prefix = prefix;
    }

    async set(key: string, value: any) {
        const storageKey = this.prefix + key;
        await AsyncStorage.setItem(storageKey, JSON.stringify(value));
    }

    getString(key: string): string | Promise<string | null> {
        const storageKey = this.prefix + key;
        return AsyncStorage.getItem(storageKey).then(value => value ? JSON.parse(value) : null);
    }

    async delete(key: string) {
        const storageKey = this.prefix + key;
        await AsyncStorage.removeItem(storageKey);
    }
}

// Export storage instances
export const zustandStorage = new Storage('zustand-storage:');
export const cacheStorage = new Storage('cache-storage:');
export const navigationStorage = new Storage('navigation-storage:');

// Define Keys
export const isFirstTimeOpenKey = 'user.isFirstTimeOpen';
export const hideUseCameraKey = 'user.hideUseCamera';
export const dontShowAgainKey = 'user.dontShowAgain';
export const confirmationKey = 'user.confirmation';
export const accountsKey = 'user.accounts';
export const contactsKey = 'user.contacts';
