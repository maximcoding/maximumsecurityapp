import React, {useState} from "react";
import {Login, SCREENS, Signup} from "../index";
import {TabsView} from "../../components/TabsView/TabsView";
import {useTranslation} from "react-i18next";
import {useStore} from "../../store/app.store";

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
