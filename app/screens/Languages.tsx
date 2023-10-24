import * as React from "react";
import {useEffect, useState} from "react";
import {useAppStore} from "../store";
import {I18nManager, ViewStyle} from "react-native";
import {$screen} from "../shared/styles";
import {palette} from "../theme/themes";
import {SearchItemList} from "../components/SearchItemList";
import {currentLocale, i18n} from "../i18n";
import {PageTitle} from "../components/PageTitle";
import {useTranslation} from "react-i18next";
import {Grid, Row} from "react-native-easy-grid";
import {spacing} from "../theme";
import {KeyboardView} from "../components/KeyboardView";
import RNRestart from 'react-native-restart';
import {Screen} from "../components/Screen";
import {IconSvg} from "../components";
import {FlagName, ImageName} from "../assets";

interface Languages {
}


export const Languages = ({}: Languages) => {

  const {uid, logout, setLanguage, language, setIsLoading} = useAppStore();
  const {t} = useTranslation();
  const [selected, setSelected] = useState<any>();

  let languages = [{
    title: 'english',
    key: 'en',
    icon: <IconSvg name={FlagName.Usa} width={30} height={30}/>,
  }, {
    title: 'hebrew',
    key: 'he',
    icon: <IconSvg name={FlagName.Israel} width={30} height={30}/>,
  }, {
    title: 'spanish',
    key: 'sp',
    icon: <IconSvg name={FlagName.Spain} width={30} height={30}/>,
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
        <Row size={1} style={{flexDirection: 'column', alignSelf: 'center'}}>
          <IconSvg name={ImageName.Brand} style={$imageStyle}/>
        </Row>
        <Row size={1} style={{flexDirection: 'column', paddingTop: spacing.md}}>
          <PageTitle title={'language'}/>
        </Row>
        <Row size={10} style={{flexDirection: 'column', paddingTop: spacing.md}}>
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
