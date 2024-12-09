import React from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {$bottomButton, $headerTitle, $subtitleStyle, $textSmallWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, TextStyle, View, ViewStyle} from "react-native";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../utils/responsive";
import {fontSize, palette, spacing} from "../../../theme";
import {Button} from "../../../components";
import {StackActions, useNavigation} from "@react-navigation/native";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {useStore} from "../../../store/app.store";
import {getDetectorImage} from "../../../utils/detector-utils";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";
import {navigate} from "../../../navigators";

export type AddDeviceDetectorSuccessProps = {
    zone?: Zone;
    partition?: SystemParamPartition;
    onContinue: () => any;
}

export const AddDetectorSuccess = (props: AddDeviceDetectorSuccessProps) => {

    const {selectedHubId, loadZones} = useStore();
    const {zone, partition} = props;
    const {t} = useTranslation();
    const navigation = useNavigation();

    const handleMoreProducts = () => {
        const pushAction = StackActions.push(NAVIGATIONS.AddDeviceStack);
        navigation.dispatch(pushAction);
    }

    const handleDone = () => {
        loadZones();
        navigate(SCREENS.AddDetectorDeviceAllProducts);
    }

    const handleZonePress = () => {
    }

    const handlePartitionPress = () => {
    }

    const subTitle = t('theDeviceHasBeenAddedTo') + ' ' + selectedHubId;

    return (<ScanScreen title={'success'}
                        subtitle={subTitle}>

            <View style={$imageContainer}>
                {zone?.detector && getDetectorImage(zone) &&
                    <Image source={getDetectorImage(zone)} style={$image}/>}
            </View>

            <Text style={$name}>{t('name')}</Text>

            <View style={$grid}>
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

            <View style={$buttons}>
                <Button style={$moreProducts} onPress={handleMoreProducts} title={'moreProducts'}/>
                <Button style={$addDevice} textStyle={$done} onPress={handleDone} title={'done'}/>
            </View>

        </ScanScreen>
    )
}

const $name: ViewStyle[] = [$textSmallWhite, {
    borderBottomWidth: 1,
    borderColor: palette.gray2,
    borderBottomColor: palette.white,
    paddingVertical: spacing.xxs,
}];
const $grid = {paddingVertical: spacing.sm};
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
    justifyContent: 'center',
    height: 120
}
const $done = {color: palette.white};

const $image: ImageStyle = {
    height: responsiveSize(100),
    width: responsiveSize(80),
}

const $buttons: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    // bottom: 60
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



