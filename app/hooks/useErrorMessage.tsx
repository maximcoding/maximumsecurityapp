import React, {useCallback, useEffect, useState} from "react";
import {useStore} from "../store/app.store";
import {Alert} from "react-native";
import {useTranslation} from "react-i18next";
import {err} from "react-native-svg/lib/typescript/xml";

export const useErrorMessage = () => {

  const {t} = useTranslation();
  const [visible, setVisible] = useState(false);
  const {error, setError} = useStore();

  const subscribeError = () => useStore.subscribe((state) => {
    if (state.error) {
      setVisible(true);
    }
  });

  useEffect(useCallback(() => {
    if (visible) {
      // @ts-ignore
      Alert.alert(t(error.code), t(error.message, error.params || null));
      setVisible(false);
      setError(null);
    }
  }, [visible]), [visible]);

  useEffect(() => {
    return subscribeError();
  }, []);

  return;
}
