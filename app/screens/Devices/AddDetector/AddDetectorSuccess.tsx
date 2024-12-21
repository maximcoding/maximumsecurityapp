import React from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {$bottomButton, $headerTitle, $screenWithPadding, $subtitleStyle, $textSmallWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, TextStyle, View, ViewStyle} from "react-native";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../utils/responsive";
import {fontSize, palette, spacing} from "../../../theme";
import {Button, ScreenX} from "../../../components";
import {RouteProp, StackActions, useNavigation} from "@react-navigation/native";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {useStore} from "../../../store/app.store";
import {getDetectorImage} from "../../../utils/detector-utils";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";
import {HubStackScreenList, navigate} from "../../../navigators";
import {Screen} from "../../../components/Screen/Screen.tsx";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack.tsx";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {$indicatorStyle} from "../../../components/PagesView/PagesView.tsx";
import {PageIndicator} from "react-native-page-indicator";
import {useHubName} from "../../../hooks/useHubName.tsx";

export interface AddDetectorSuccessParams {
    zone: Zone;
    partition: any;
}

interface AddDetectorSuccessPropsRoute extends RouteProp<any, any> {
    params: AddDetectorSuccessParams | any
}


export type AddDetectorSuccessProps = {
    zone?: Zone;
    partition?: SystemParamPartition;
    onContinue: () => any;
    navigation: NativeStackNavigationProp<any, any>,
    route: AddDetectorSuccessPropsRoute;
}

export const AddDetectorSuccess = (props: AddDetectorSuccessProps) => {

    const {selectedHubId, loadZones} = useStore();
    const {hubName} = useHubName();
    const {zone, partition} = props?.route?.params || props;
    const {t} = useTranslation();
    const navigation = useNavigation();

    const handleMoreProducts = () => {
        const state = navigation.getState();
        const currentIndex = state.index;
        const previousScreenName = state.routes[currentIndex - 1]?.name;
        navigate(previousScreenName);
    }

    const handleDone = () => {
        loadZones();
        navigate(SCREENS.AllProducts);
    }

    const handleZonePress = () => {
    }

    const handlePartitionPress = () => {
    }

    const subTitle = t('theDeviceHasBeenAddedTo') + ' ' + (hubName || selectedHubId);

    return (
        <ScreenX
            style={$screenWithPadding}
            preset={'scroll'}
            contentContainerStyle={{flex: 1, paddingTop: 50}}
            safeAreaEdges={["top", "bottom"]}>
            <ScanScreen
                title={'success'}
                subtitle={subTitle}>
                <View style={$imageContainer}>
                    {zone?.detector && getDetectorImage(zone) &&
                        <Image source={getDetectorImage(zone)} style={$image}/>}
                </View>
                <View style={$buttons}>
                    <View style={$grid}>
                        <Text style={$name}>{t('name')}</Text>
                        <View style={$row}>
                            <Text style={$label}>{t('zoneNumber')}</Text>
                            <Button
                                // disabled={true}
                                onPress={handleZonePress}
                                style={$whiteButton}
                                textStyle={$buttonTitle} title={zone?.name}/>
                        </View>
                        <View style={$row}>
                            <Text style={$label}>{t('partition')}</Text>
                            <Button
                                // disabled={true}
                                onPress={handlePartitionPress}
                                style={$greenButton}
                                textStyle={$buttonTitle}
                                title={partition?.name}/>
                        </View>
                    </View>
                    <Button style={$moreProducts} onPress={handleMoreProducts} title={'moreProducts'}/>
                    <Button style={$addDevice} textStyle={$done} onPress={handleDone} title={'done'}/>
                </View>
            </ScanScreen>
            <PageIndicator
                style={$indicatorStyle}
                variant={'beads'}
                color={palette.white}
                activeColor={palette.green}
                count={3}
                current={1}
            />
        </ScreenX>)
}

const $name: ViewStyle[] = [$textSmallWhite, {
    borderBottomWidth: 1,
    borderColor: palette.gray2,
    borderBottomColor: palette.white,
    paddingVertical: spacing.xxs,
}];
const $grid: ViewStyle = {
    paddingVertical: spacing.sm,
    alignContent: 'center',
};
const $label = [$textSmallWhite, {flex: 1}]

const $row: ViewStyle = {
    flexDirection: "row",
    paddingVertical: spacing.sm,
    alignItems: 'center'
};

const $buttonTitle: TextStyle = {
    fontSize: fontSize.small,
    fontWeight: '400'
};

const $whiteButton: ViewStyle = {
    width: 100,
    height: 32,
    backgroundColor: palette.white
};
const $greenButton: ViewStyle = {
    width: 100,
    height: 32,
    backgroundColor: palette.green
};

const $imageContainer: ViewStyle = {
    flexDirection: 'column',
    alignItems: "center",
    height: 180
}
const $done = {color: palette.white};

const $image: ImageStyle = {
    height: 180,
    width: 180,
}

const $buttons: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
}

const $moreProducts: ViewStyle = {
    marginBottom: spacing.md,
}

const $addDevice: TextStyle = {
    ...$moreProducts,
    backgroundColor: 'transparent',
    borderColor: palette.white,
    borderWidth: 1,
}


const $successTitle: TextStyle = {
    ...$headerTitle,
    color: palette.white,
    fontSize: normalize(30),
}


const $successSubtitle: TextStyle = {
    alignSelf: 'center',
    ...$subtitleStyle,
    color: palette.white,
}



