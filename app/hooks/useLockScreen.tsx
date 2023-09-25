import React, {useState} from "react";
import {useAppStore} from "../store";


export const useLockScreen = () => {
  const state = useAppStore(state => state);
  const [pin, setPin] = useState('');
  const [isLocked, setIsLocked] = useState(state.enableDeviceLock);
  const [isPinValid, setIsPintValid] = useState(false);


  return {
    pin,
    setPin,
    isLocked,
    setIsLocked,
    isPinValid,
    setIsPintValid
  }

}

