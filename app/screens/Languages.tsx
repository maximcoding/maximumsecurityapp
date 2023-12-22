import * as React from "react";
import {useEffect, useState} from "react";
import {useStore} from "../store";
import {I18nManager, StyleSheet, View, ViewStyle} from "react-native";
import {SearchItemList} from "../components/SearchItemList";
import {currentLocale, i18n, LanguageKey} from "../i18n";
import {PageTitle} from "../components/Titles/PageTitle";
import {palette, spacing} from "../theme";
import RNRestart from 'react-native-restart';
import {Button, IconSvg, ScreenX} from "../components";
import {FlagName, ImageName} from "../assets";
import {$headerHeight, $screenWithPadding} from "../shared/styles";
import {navigate} from "../navigators";
import {NAVIGATIONS, SCREENS} from "./index";


export const Languages = () => {

  const {userProfile, setLanguage, setIsLoading} = useStore();
  const [selected, setSelected] = useState<any>();

  let languages = [{
    title: 'english',
    key: LanguageKey.english,
    image: <IconSvg name={FlagName.Usa} width={30} height={30}/>,
  }, {
    title: 'spanish',
    key: LanguageKey.spanish,
    image: <IconSvg name={FlagName.Spain} width={30} height={30}/>,
  }, {
    title: 'hebrew',
    key: LanguageKey.hebrew,
    image: <IconSvg name={FlagName.Israel} width={30} height={30}/>,
  }];

  const findSelected = (value: string) => languages?.find(item => value?.includes(item.key));

  const handleFindLanguage = async (selected: any) => {
    const {key} = selected;
    setLanguage(key);
    const isRtl = key === LanguageKey.hebrew;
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
    setSelected(findSelected(userProfile.language || currentLocale));
  }, []);

  const handleContinue = () => {
    navigate(NAVIGATIONS.AuthTabsView);
  };

  return (
    <ScreenX preset={'scroll'} contentContainerStyle={styles.container}
             safeAreaEdges={["top", "bottom"]}>

      <View style={styles.image}>
        <IconSvg name={ImageName.Brand} style={styles.image}/>
      </View>
      <View style={styles.title}>
        <PageTitle title={'language'}/>
      </View>
      <View style={styles.dropdown}>
        <SearchItemList onSelect={handleFindLanguage}
                        selected={selected}
                        data={languages}
                        placeholder={'findYourLanguage'}/>
      </View>
      <View style={styles.continueContainer}>
        <Button onPress={handleContinue} title={'continue'}/>
      </View>
    </ScreenX>)
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: $headerHeight,
    ...$screenWithPadding
  },
  continueContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: $headerHeight
  },
  image: {
    alignSelf: 'center',
  },
  title: {
    alignSelf: 'center',
    paddingTop: spacing.xs
  },
  dropdown: {
    flexDirection: 'column',
    paddingTop: spacing.lg
  }
})

