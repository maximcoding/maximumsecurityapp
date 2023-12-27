import React from "react";
import {Login, SCREENS, Signup} from "../index";
import {TabsView} from "../../components/TabsView/TabsView";
import {useTranslation} from "react-i18next";

export const AuthTabsView = (props) => {

  const {t} = useTranslation();
  const tabScreens = [
    {
      key: 'first',
      title: t(SCREENS.Login),
      component: Login,
    },
    {
      key: 'second',
      title: t(SCREENS.Signup),
      component: Signup,
    },
  ];

  return (<TabsView {...props} tabScreens={tabScreens}/>)
}
