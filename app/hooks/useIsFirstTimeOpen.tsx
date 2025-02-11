import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {useMMKVBoolean} from "react-native-mmkv";
import {isFirstTimeOpenKey, mmkvStorage} from "../mmkv.storage.ts";

export const useIsFirstTimeOpen = () => {

  const {setIsAuthenticated} = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [isFirstTimeOpen, setIsFirstTimeOpen] = useMMKVBoolean(isFirstTimeOpenKey)

  const init = async () => {
    const result = mmkvStorage.getBoolean(isFirstTimeOpenKey);
    if (result === null) {
      setIsFirstTimeOpen(true);
    }
  }

  const handleOnBoardingDone = async () => {
    setIsFirstTimeOpen(false);
    setIsAuthenticated(true);
  }

  useEffect(() => {
    init().then(res => {
      setIsLoading(false);
    }).catch(err => console.log('isFirstTimeOpen init' , err));
  }, []);

  return {
    isLoading,
    isFirstTimeOpen,
    setIsFirstTimeOpen,
    handleOnBoardingDone
  }
}
