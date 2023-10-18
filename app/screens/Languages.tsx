import * as React from "react";
import {useEffect, useState} from "react";
import {useAppStore} from "../store";
import {I18nManager, ViewStyle} from "react-native";
import {$screen} from "../shared/styles";
import {palette} from "../theme/themes";
import {Flags, AppIcon} from "../assets";
import {SearchItemList} from "../components/SearchItemList";
import {i18n, currentLocale} from "../i18n";
import {HeaderTitle} from "../components/HeaderTitle";
import {useTranslation} from "react-i18next";
import {Grid, Row} from "react-native-easy-grid";
import {spacing} from "../theme";
import {KeyboardView} from "../components/KeyboardView";
import RNRestart from 'react-native-restart';
import {Screen} from "../components/Screen";

interface Languages {
}


export const Languages = ({}: Languages) => {

  const {uid, logout, setLanguage, language, setIsLoading} = useAppStore();
  const {t} = useTranslation();
  const [selected, setSelected] = useState<any>();

  let languages = [{
    title: 'english',
    key: 'en',
    icon: <Flags.Usa width={30} height={30}/>,
  }, {
    title: 'hebrew',
    key: 'he',
    icon: <Flags.Israel width={30} height={30}/>
  }, {
    title: 'spanish',
    key: 'sp',
    icon: <Flags.Spain width={30} height={30}/>
  }];

  const findSelected = (value: string) => languages.find(item => value.includes(item.key));

  const handleOnSelectChange = async (selected: any) => {
    const {key} = selected;
    setLanguage(key);
    const isRtl = key === 'he';
    const isPrevRtl = I18nManager.isRTL;
    if (isRtl) {
      I18nManager.forceRTL(isRtl);
      setIsLoading(true);
      RNRestart.restart();
    } else if (isPrevRtl) {
      I18nManager.forceRTL(isRtl);
      setIsLoading(true);
      RNRestart.restart();
    }
    setIsLoading(false);
    setSelected(selected);
    await i18n.changeLanguage(key);
  }

  useEffect(() => {
    setSelected(findSelected(language || currentLocale));
  }, []);

  return (
    <Screen style={$screen}>
      <Grid>
        <Row size={1} style={{flexDirection: 'column'}}>
          <AppIcon.Brand style={$imageStyle}/>
        </Row>
        <Row size={1} style={{flexDirection: 'column', paddingTop: spacing.md}}>
          <HeaderTitle title={'language'}/>
        </Row>
        <Row size={10} style={{flexDirection: 'column',paddingTop: spacing.md}}>
          <KeyboardView>
            <SearchItemList onSelect={handleOnSelectChange}
                            selected={selected}
                            data={languages}
                            placeholder={'findYourLanguage'}/>
          </KeyboardView>
        </Row>
      </Grid>
    </Screen>)
}


const $imageStyle: ViewStyle = {
  width: 200,
  height: 200,
  paddingTop: spacing.xs,
  alignItems: 'center',
  justifyContent: 'center',
  alignSelf: 'center'
}

const $inputType: ViewStyle = {
  flexDirection: 'row',
  width: '100%',
  backgroundColor: palette.white,
}
