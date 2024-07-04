import {
    Image, ImageStyle,
    StyleSheet, Text,
    TouchableOpacity, View, ViewStyle,
} from "react-native";
import React, {useEffect, useState} from "react";
import {palette, spacing} from "../../theme";
import {$borderRadius, $textBold, $textSemiBold, $textSmall, $textSmallWhite, $textWhite} from "../../shared/styles";
import useCameraImage from "../../hooks/useCameraImage";
import {Spinner} from "../../components/Spinner";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {IconSize} from "../../theme/sizing";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow";
import {useTranslation} from "react-i18next";
import {useStore} from "../../store/app.store";


export type ObjectPictureProps = {
    selectedHubId: string;
    isColumn?: boolean;
    onSwitch: (partitionId: string, arm: number) => void;
    partition: any;
    style?: ImageStyle;
    placeholderStyle?: ViewStyle;
    disableUpload?: boolean;
    placeholderHeight?: number;
    placeholderWidth?: number;
    showCircle?: boolean;
    showCamera?: boolean;
};

const WIDTH = 130;

export const RoomImage = (props: ObjectPictureProps) => {

    const {t} = useTranslation();
    const {disableUpload, selectedHubId, partition, isColumn} = props;

    const [downloadUrl, setDownloadUrl] = useState(`images/devices/${selectedHubId}/partitions/${partition?.id}`);

    const camera = useCameraImage(`images/devices/${selectedHubId}/partitions/${partition.id}`);

    const [armed, setArmed] = useState(partition.arm === 1);
    const {updatePartition} = useStore();
    const handleOnPress = () => {
        if (!disableUpload) {
            if (camera.shotAndUpload) {
                downloadUrl && camera.shotAndUpload(downloadUrl);
            }
        }
    }

    useEffect(() => {
        setArmed(!!partition.arm);
    }, [partition]);

    const cameraIcon = (styles?: any) => {
        return (<View style={styles}>
            <IconSvg name={IconName.Camera}
                     size={IconSize.Button}
                     fillColor={palette.black}/>
        </View>)
    }

    const showPlaceHolder = () => {
        if (!camera?.uri) {
            return <View style={[$placeholder, props.placeholderStyle,
                camera?.isLoading ? {backgroundColor: palette.transparent} : {}]}>
                {camera?.isLoading && <Spinner/>}
                {!camera?.isLoading && cameraIcon($topLeft)}
                {switchButton()}
            </View>;
        }
    }

    const handleSwitch = () => {
        const arm = Number(!partition.arm);
        props.onSwitch(partition.id, arm);
    }


    const $image = {
        height: isColumn ? WIDTH - 10 : WIDTH + 10,
        width: isColumn ? WIDTH - 10 : WIDTH + 10,
        borderRadius: $borderRadius + 10,
        borderColor: partition.arm ? palette.orange : palette.green,
        borderWidth: 1,
    } as ImageStyle;

    const $placeholder: ViewStyle = {
        height: isColumn ? WIDTH - 10 : WIDTH + 10,
        width: isColumn ? WIDTH - 10 : WIDTH + 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: $borderRadius + 10,
        backgroundColor: palette.transparent,
        borderWidth: 1,
        borderColor: partition.arm ? palette.orange : palette.green
    }

    const renderImage = () => {
        if (camera?.uri) {
            const {uri} = camera;
            return <View style={[styles.imageShadow]}>
                <Image style={[$image, props.style]} source={{uri}}/>
                {switchButton()}
            </View>;
        }
    }

    const switchButton = () => (<View style={$bottomRight}>
        <SwitchRow
            labelText={''}
            showExclamation={false}
            isEnabled={armed}
            onValueChange={handleSwitch}/>
    </View>)

    return (<View
        style={[styles.container, !isColumn && {paddingHorizontal: spacing.lg, paddingBottom: spacing.lg}]}>
        <Text numberOfLines={1}
              ellipsizeMode='tail'
              style={$title}>
            {t(partition?.name)}
        </Text>
        <TouchableOpacity onPress={handleOnPress}>
            {renderImage()}
            {showPlaceHolder()}
        </TouchableOpacity>
    </View>)
}

const $title: ViewStyle = {
    ...$textSmallWhite,
    ...$textSemiBold,
    padding: spacing.xxs,
    // width: WIDTH - 10,
}


const $topLeft = {
    position: 'absolute',
    top: spacing.sm, left: spacing.sm
};

const $bottomRight: ViewStyle = {
    position: 'absolute',
    bottom: 0,
    right: 10
};

const styles = StyleSheet.create({
    container: {
        minWidth: WIDTH,
        paddingHorizontal: spacing.xs,
        justifyContent: 'center',
        flexDirection: 'column'
    },
    imageShadow: {
        backgroundColor: palette.black,
        shadowColor: palette.black, // Black shadow
        shadowOffset: {width: 0, height: -10}, // Offset shadow slightly downwards
        shadowOpacity: 0.5, // Set shadow opacity
        shadowRadius: 4, // Soften the shadow
        elevation: 5, // For Android API 28 and above
    }
});
