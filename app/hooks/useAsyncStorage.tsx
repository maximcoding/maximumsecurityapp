import {useState, useEffect, useCallback} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAsyncStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(initialValue);

    const getStoredItem = useCallback(async () => {
        try {
            const item = await AsyncStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading value for key "${key}":`, error);
            return initialValue;
        }
    }, [key, initialValue]);

    const setItem = useCallback(async (value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            await AsyncStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error(`Error storing value for key "${key}":`, error);
        }
    }, [key, storedValue]);

    useEffect(() => {
        (async () => {
            const storedItem = await getStoredItem();
            setStoredValue(storedItem);
        })();
    }, [getStoredItem]);

    return [storedValue, setItem];
};
