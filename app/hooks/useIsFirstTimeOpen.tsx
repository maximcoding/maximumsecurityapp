import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useStore} from "../store/app.store";

export const useIsFirstTimeOpen = () => {

  const {setIsAuthenticated} = useStore();
  const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const init = async () => {
    const result = await AsyncStorage.getItem('isFirstTimeOpen');
    if (result === null) {
      setIsFirstTimeOpen(true);
    }
  }

  const handleOnBoardingDone = async () => {
    setIsFirstTimeOpen(false);
    await AsyncStorage.setItem('isFirstTimeOpen', '!!');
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
