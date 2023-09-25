import React, {useEffect, useState} from "react";
import {useAppStore} from "../store";
import {Dialog} from "@rneui/themed";
import {Text} from "react-native";
import {$textError} from "../shared/styles";
import {useTranslation} from "react-i18next";

export const useErrorMessage = () => {

  const {t} = useTranslation();

  const [showError, setShowError] = useState(false);

  const {setError, error} = useAppStore(state => state);

  const subscribeError = () => useAppStore.subscribe((state) => {
    if (state.error) {
      setShowError(true);
      // todo show error dialog
      setTimeout(() => {
        setShowError(false);
        setError('');
      }, 2000)
    }
  });

  useEffect(() => {
    return subscribeError();
  }, []);

  return (<Dialog
    isVisible={showError}
    onBackdropPress={() => setShowError(false)}>
    <Dialog.Title title={t('error')}/>
    <Text style={$textError}>{error}</Text>
  </Dialog>)
}
