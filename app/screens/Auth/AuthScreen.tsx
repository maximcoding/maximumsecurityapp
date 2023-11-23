import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Login, SCREENS, Signup} from "../index";
import {TabsView} from "./TabsView";

export const AuthScreen = (props) => {

  const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(false);

  const {t} = useTranslation();

  React.useEffect(() => props.navigation
      .setOptions({title: t(isFirstTimeOpen ? 'registration' : 'welcomeBack')})
    , [props]);

  useEffect(() => {
    AsyncStorage.getItem('isFirstTimeOpen')
      .then(res => setIsFirstTimeOpen('no' !== res));
  }, []);

  const tabScreens = [
    {
      key: 'first',
      title: SCREENS.Login,
      component: Login,
    },
    {
      key: 'second',
      title: SCREENS.Signup,
      component: Signup,
    },
  ];

  return (<TabsView {...props} tabScreens={tabScreens}/>)
}
