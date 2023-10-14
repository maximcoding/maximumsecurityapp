import * as React from "react";
import {FC, useEffect, useState} from "react";
import {useAppStore} from "../store";
import {I18nManager, ViewStyle} from "react-native";
import {$screen} from "../shared/styles";
import {palette} from "../theme/themes";
import {Screen} from "../components/Screen";
import {Flags, AppIcon} from "../assets";
import {SearchItemList} from "../components/SearchItemList";
import {i18n, currentLocale} from "../i18n";
import {ScreenTitle} from "../components/ScreenTitle";
import {useTranslation} from "react-i18next";


interface Languages {
}

export const Languages: FC<Languages> = () => {

  const {uid, logout, setLanguage} = useAppStore();
  const {t} = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState<number>();

  let languages = [{
    title: 'english',
    key: 'en',
    icon: <Flags.Usa width={30} height={30}/>,
  }, {
    title: 'hebrew',
    key: 'he',
    icon: <Flags.Israel width={30} height={30}/>
  }];

  const findSelected = async (value: string) => {
    const index = languages.findIndex(item => value.includes(item.key));
    setSelectedIndex(index);
    setLanguage(value);
    i18n.changeLanguage(value).then(() => {
      if (value === 'he') {
        I18nManager.forceRTL(true);
      } else {
        I18nManager.forceRTL(false);
      }
    });
  }

  const handleOnSelectChange = async (item: any) => findSelected(item.key);

  useEffect(() => {
    findSelected(currentLocale);
  }, []);

  return (<Screen style={$screen}>

    <AppIcon.Brand style={$imageStyle}/>

    <ScreenTitle title={'language'}/>

    <SearchItemList onSelect={handleOnSelectChange}
                    selectedIndex={selectedIndex}
                    data={languages}
                    placeholder={'findYourLanguage'}/>
  </Screen>)
}


const $imageStyle: ViewStyle = {
  width: 200,
  height: 200,
  paddingTop: 10,
  alignItems: 'center',
  justifyContent: 'center',
  alignSelf: 'center'
}

const $inputType: ViewStyle = {
  flexDirection: 'row',
  width: '100%',
  backgroundColor: palette.white,
}
