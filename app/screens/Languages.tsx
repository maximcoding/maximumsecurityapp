import * as React from "react";
import {useEffect, useState} from "react";
import {useStore} from "../store";
import {I18nManager, StyleSheet, View} from "react-native";
import {SearchItemList} from "../components/SearchItemList";
import {currentLocale, i18n} from "../i18n";
import {PageTitle} from "../components/Titles/PageTitle";
import {spacing} from "../theme";
import RNRestart from 'react-native-restart';
import {IconSvg} from "../components";
import {FlagName, ImageName} from "../assets";


export const Languages = () => {

  const {userProfile, setLanguage, setIsLoading} = useStore();
  const [selected, setSelected] = useState<any>();

  let languages = [{
    title: 'english',
    key: 'en',
    icon: <IconSvg name={FlagName.Usa} width={30} height={30}/>,
  }, {
    title: 'spanish',
    key: 'sp',
    icon: <IconSvg name={FlagName.Spain} width={30} height={30}/>,
  }, {
    title: 'hebrew',
    key: 'he',
    icon: <IconSvg name={FlagName.Israel} width={30} height={30}/>,
  }];

  const findSelected = (value: string) => languages?.find(item => value?.includes(item.key));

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
    setSelected(findSelected(userProfile.language || currentLocale));
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.image}>
        <IconSvg name={ImageName.Brand} style={styles.image}/>
      </View>
      <View style={styles.title}>
        <PageTitle title={'language'}/>
      </View>
      <View style={styles.dropdown}>
        <SearchItemList onSelect={handleOnSelectChange}
                        selected={selected}
                        data={languages}
                        placeholder={'findYourLanguage'}/>
      </View>
    </View>)
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center'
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

