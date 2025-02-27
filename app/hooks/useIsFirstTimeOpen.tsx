import {useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {isFirstTimeOpenKey, cacheStorage} from "../storage.ts";

export const useIsFirstTimeOpen = () => {

  const {setIsAuthenticated} = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(false)

  const init = async () => {
    const result = await cacheStorage.getString(isFirstTimeOpenKey);
    if (result === null) {
      setIsFirstTimeOpen(true);
    }
  }

  const handleOnBoardingDone = async () => {
    setIsFirstTimeOpen(false);
    await cacheStorage.set(isFirstTimeOpenKey, 'false');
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
