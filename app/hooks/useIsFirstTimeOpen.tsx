import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {isFirstTimeOpenKey, cacheStorage} from "../storage.ts";
import {CommonActions, useNavigation} from "@react-navigation/native";
import {NAVIGATIONS} from "../screens";

export const useIsFirstTimeOpen = () => {

    const [isLoading, setIsLoading] = useState(true);
    const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(true);
    const setIsAuthenticated = useStore(state => state.setIsAuthenticated)
    const init = async () => {
        const result = await cacheStorage.getString(isFirstTimeOpenKey);
        setIsFirstTimeOpen(result === null);

    }

    const handleOnBoardingDone = async () => {
        setIsFirstTimeOpen(false);
        await cacheStorage.set(isFirstTimeOpenKey, false);
        setIsAuthenticated(true);
    }

    useEffect(() => {
        init().then(res => {
            setIsLoading(false);
        }).catch(err => console.log('isFirstTimeOpen init', err));
    }, []);

    return {
        isLoading,
        isFirstTimeOpen,
        handleOnBoardingDone
    }
}
