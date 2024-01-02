import {
  Image,
  ImageStyle,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions, ViewStyle, TextStyle
} from "react-native";
import React, {useEffect, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg, ScreenX} from "../../components";
import {IconName, ImagePng} from "../../assets";
import {responsiveSize} from "../../utils/responsive";
import {fontSize, palette} from "../../theme";
import {spacing} from "../../theme";
import {normalize} from "@rneui/themed";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import {IconSize} from "../../theme/sizing";
import {$rowCenter, $screenPadding, $textWhite} from "../../shared/styles";
import {useStore} from "../../store";
import {navigate} from "../../navigators";
import {NAVIGATIONS} from "../index";
import {Spinner} from "../../components/Spinner";
import {RedButton} from "../../components/Buttons/RedButton";
import {SearchItem} from "../../components/TextInput/SearchItem";

export const HubModalList = ({navigation}) => {

  const {t} = useTranslation();
  const {height} = useWindowDimensions();
  const {hubs, removeHubDevice, selectHub} = useStore();
  const [list, setList] = useState<any>([]);

  const handleSearch = (value: string) => {
    const trimmed = value?.trim();
    const filtered = hubs.filter(hub => {
      hub.name.includes(trimmed) ||
      hub.id?.includes(trimmed)
    })
    setList(filtered);
  }

  const handleOnPressNewHub = () => navigate(NAVIGATIONS.AddHubStack)

  const handleOnPressHub = (hubId) => {
    selectHub(hubId);
    navigation.goBack();
  }

  if (!hubs.length) {
    return <Spinner/>
  }

  useEffect(() => {
    setList(hubs);
  }, [hubs]);

  const handleRemoveHub = async (hubId: string) => removeHubDevice(hubId);

  return (<ScreenX>
    <ScreenModal style={{...$screenPadding, height}}>
      <View style={{...$rowCenter, paddingRight: spacing.md}}>
        <View style={{paddingTop: spacing.md, paddingBottom: spacing.md, paddingRight: spacing.md}}>
          <Image source={ImagePng.HubBlack} style={$image}/>
        </View>
        <View style={{flex: 1}}>
          <View style={$rowCenter}>
            <Text style={[$textWhite, {fontSize: fontSize.small, flex: 1}]}>'Work Rami'</Text>
            <TouchableOpacity
              onPress={handleOnPressNewHub}
              style={$rowCenter}>
              <Text style={$newHubText}>{t('newHub')}</Text>
              <IconSvg name={IconName.PlusSmall} color={palette.green}/>
            </TouchableOpacity>
          </View>
          <SearchItem iconStyle={{display: 'none'}}
                      placeholderColor={palette.gray0}
                      onChange={handleSearch}/>
        </View>
      </View>
      <DividerGradient/>
      <ScrollView style={{flex: 1}}>
        {list.map((obj, index) => (
          <View key={index} style={[$screenPadding, {flex: 1}]}>
            <View style={[$rowCenter, {paddingVertical: spacing.md}]}>
              <TouchableOpacity
                style={{flex: 1}}
                onPress={() => handleOnPressHub(obj.id)}>
                <Text style={[$textWhite]}>{obj?.name || obj.id}</Text>
              </TouchableOpacity>
              <View style={$rowCenter}>
                <View style={{paddingHorizontal: spacing.xs}}>
                  <IconSvg name={IconName.File} size={IconSize.Button}/>
                </View>
                <RedButton title={t('remove')} onPress={() => handleRemoveHub(obj.id)}/>
              </View>
            </View>
            <DividerGradient/>
          </View>)
        )}
      </ScrollView>
    </ScreenModal>
  </ScreenX>)
}

const $newHubText: TextStyle = {
  fontSize: normalize(16),
  color: palette.white,
  padding: spacing.xs
};

const $searchInput: ViewStyle = {
  height: 30,
  paddingBottom: 15,
  borderRadius: 4,
  backgroundColor: palette.gray2
};

const $image: ImageStyle = {
  height: responsiveSize(60),
  width: responsiveSize(60),
}
