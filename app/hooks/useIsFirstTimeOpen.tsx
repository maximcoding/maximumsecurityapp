import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {isFirstTimeOpenKey, cacheStorage} from "../storage.ts";
import {CommonActions, useNavigation} from "@react-navigation/native";
import {NAVIGATIONS} from "../screens";

export const useIsFirstTimeOpen = () => {

    const [isLoading, setIsLoading] = useState(true);
    const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(true);
    const navigation = useNavigation();

    const restartNavigation = () => {
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: NAVIGATIONS.HomeTabs }],
            })
        );
    };
    const init = async () => {
        const result = await cacheStorage.getString(isFirstTimeOpenKey);
        setIsFirstTimeOpen(result === null);

    }

    const handleOnBoardingDone = async () => {
        setIsFirstTimeOpen(false);
        await cacheStorage.set(isFirstTimeOpenKey, false);
        restartNavigation();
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
