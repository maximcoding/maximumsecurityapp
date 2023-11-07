import {Dimensions, Image, ImageStyle, Text, View, Button, TouchableOpacity} from "react-native";
import React from "react";
import {ScreenModal} from "../../../components/ScreenModal";
import {IconSvg, ScreenX} from "../../../components";
import {IconName, ImagePng} from "../../../assets";
import {responsiveSize} from "../../../utils/responsive";
import {palette} from "../../../theme/themes";
import {spacing, typography} from "../../../theme";
import {normalize} from "@rneui/themed";
import {SearchInput} from "../../../components/TextInput/SearchInput";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../../components/DividerGradient";
import {Divider} from "../../../components/Divider";
import {IconSize} from "../../../theme/sizing";
import {Screen} from "../../../components/Screen";
import {$screenPadding} from "../../../shared/styles";


const {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
} = Dimensions.get('window');

export const SelectedDevice = () => {

  const {width, height} = Dimensions.get('window');
  const {t} = useTranslation();
  const handleSearch = (value) => {

  }

  return (
    <ScreenX>
      <ScreenModal style={{...$screenPadding, height}}>
        <View style={[{flexDirection: 'row', alignItems: 'center'}]}>
          <View style={{paddingTop: spacing.md, paddingBottom: spacing.md, paddingRight: spacing.md}}>
            <Image source={ImagePng.Hub} style={$image}/>
          </View>
          <View style={{flex: 1}}>
            <View style={{flexDirection: 'row', alignItems: 'center', paddingBottom: spacing.xs}}>
              <IconSvg name={IconName.Plus} size={20} color={palette.green}/>
              <Text style={{fontSize: normalize(16), color: palette.white, padding: spacing.xs}}>New Hub</Text>
            </View>
            <SearchInput iconStyle={{display: 'none'}} containerStyle={{
              height: 30,
              paddingBottom: 15,
              borderRadius: 4,
              backgroundColor: palette.grayDark
            }} placeholderColor={palette.gray} onChange={handleSearch}/>
          </View>
        </View>
        <DividerGradient/>
        <View style={[$screenPadding, {paddingTop: 10}]}>
          <View style={{flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md}}>
            <Text style={{color: palette.white, fontSize: typography.fontSize.normal, flex: 1, fontWeight: 500}}>Dvir
              Home</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={{paddingHorizontal: spacing.xs}}>
                <IconSvg name={IconName.File} size={IconSize.Button}/>
              </View>
              <TouchableOpacity style={{
                borderWidth: 0.9,
                borderRadius: 8,
                borderColor: palette.orange
              }}>
                <Text style={{
                  color: palette.orange,
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  fontSize: typography.fontSize.normal
                }}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={[$screenPadding, {paddingTop: 10}]}>
          <View style={{flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md}}>
            <Text style={{color: palette.white, fontSize: typography.fontSize.normal, flex: 1}}>Dvir Home</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={{paddingHorizontal: spacing.xs}}>
                <IconSvg name={IconName.File} size={IconSize.Button}/>
              </View>
              <TouchableOpacity style={{
                borderWidth: 0.9,
                borderRadius: 8,
                borderColor: palette.orange
              }}>
                <Text style={{
                  color: palette.orange,
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  fontSize: typography.fontSize.normal
                }}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Divider/>
      </ScreenModal>
    </ScreenX>)
}

const $image: ImageStyle = {
  height: responsiveSize(60),
  width: responsiveSize(60),
}
