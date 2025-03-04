import {useTranslation} from "react-i18next";
import {Button, ScreenX} from "../../components";
import {Image, ImageStyle, Text, View, ViewStyle} from "react-native";
import {
    $bottomButton,
    $headerHeight,
    $screenWithPadding,
    $textCenter,
    $textSmallWhite,
} from "../../shared/styles";
import React, {useEffect} from "react";
import {useStore} from "../../store/app.store";
import {ImagePng, ImageSvg} from "../../assets";
import {Avatar} from "../../components/Avatar/Avatar";
import {spacing} from "../../theme";
import {responsiveSize} from "../../utils/responsive";
import {navigate} from "../../navigators";
import {NAVIGATIONS} from "../index";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen.tsx";

export const SignupSuccess = () => {

    const {userProfile} = useStore();
    const {isFirstTimeOpen} = useIsFirstTimeOpen();
    const {t} = useTranslation();

    const handleContinue = () => {
        if (isFirstTimeOpen) {
            navigate(NAVIGATIONS.OnBoarding);
        }
    }

    return <ScreenX preset={'auto'} style={$screenWithPadding}>

        <View style={{
            alignContent: 'center',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1
        }}>
            <Text style={[$textSmallWhite, $textCenter, {letterSpacing: 0.2}]}>
                {t('welcome') + ' ' + userProfile.firstName}
            </Text>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
            }}>
                <View style={{
                    alignContent: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: 100,
                }}>
                    <Image source={ImagePng.ConfetyCub1} style={$cubLeft}/>
                    <Image source={ImagePng.Confety} style={$confetyLeftUp}/>
                    <Image source={ImagePng.Confety2} style={$confetyLeftDown}/>
                </View>
                <Avatar
                    style={{height: 90, width: 90}}
                    placeholderHeight={104}
                    placeholderWidth={104}/>
                <View style={{justifyContent: 'center', width: 100}}>
                    <Image source={ImagePng.ConfetyCub2} style={$cubRight}/>
                    <Image source={ImagePng.Confety3} style={$confetyRight}/>
                </View>
            </View>
            <Text style={[$textSmallWhite,
                $textCenter, {
                    width: 220,
                    paddingTop: 50,
                    letterSpacing: 0.1,
                    paddingVertical: spacing.xl
                }]}>
                {t('nowYouCanExperience')}
            </Text>
        </View>


        <View style={$bottomButton}>
            <Button onPress={handleContinue} title={'continue'}/>
        </View>
    </ScreenX>
}


const $confetyLeftUp: ImageStyle = {
    height: responsiveSize(20),
    width: responsiveSize(30),
}
const $confetyLeftDown: ImageStyle = {
    top: 10,
    height: responsiveSize(20),
    width: responsiveSize(30),
}
const $cubLeft: ImageStyle = {
    top: 20,
    height: responsiveSize(40),
    width: responsiveSize(40),
}


const $confetyRight: ImageStyle = {
    left: 20,
    height: responsiveSize(20),
    width: responsiveSize(30),
}
const $cubRight: ImageStyle = {
    top: 20,
    height: responsiveSize(60),
    width: responsiveSize(60),
}
