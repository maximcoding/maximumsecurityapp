import React, {useEffect} from "react";
import {useStore} from "../store/app.store";
import {Alert} from "react-native";
import {useTranslation} from "react-i18next";

export const useErrorMessage = () => {

  const {t} = useTranslation();
  const {error} = useStore();

  const subscribeError = () => useStore.subscribe((state) => {
    if (state.error) {
      // @ts-ignore
      Alert.alert(t(error.code), t(error.message, error.params || null));
    }
  });

  useEffect(() => {
    return subscribeError();
  }, []);

  return;
}
