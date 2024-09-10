import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
    ImageStyle,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import FastImage from 'react-native-fast-image';
import { palette, spacing } from "../../theme";
import { $borderRadius, $textSemiBold, $textSmallWhite } from "../../shared/styles";
import useCameraImage from "../../hooks/useCameraImage";
import { Spinner } from "../../components/Spinner";
import { IconSvg } from "../../components";
import { IconName } from "../../assets";
import { IconSize } from "../../theme/sizing";
import { SwitchRow } from "../Hubs/ZoneFeatures/components/shared/SwitchRow";
import { useTranslation } from "react-i18next";
import { useStore } from "../../store/app.store";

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

const RoomImage: React.FC<ObjectPictureProps> = React.memo((props) => {

    const { t } = useTranslation();
    const { disableUpload, selectedHubId, partition, isColumn } = props;

    const downloadUrl = useMemo(() => `images/devices/${selectedHubId}/partitions/${partition?.id}`, [selectedHubId, partition]);
    const camera = useCameraImage(downloadUrl);
    const [armed, setArmed] = useState(partition.arm === 1);
    const { updatePartition } = useStore();

    useEffect(() => {
        setArmed(partition.arm === 1);
    }, [partition]);

    const handleOnPress = useCallback(() => {
        if (!disableUpload && camera.shotAndUpload) {
            camera.shotAndUpload(downloadUrl);
        }
    }, [disableUpload, camera, downloadUrl]);

    const handleSwitch = useCallback(() => {
        const arm = Number(!partition.arm);
        props.onSwitch(partition.id, arm);
    }, [partition, props]);

    const cameraIcon = useMemo(() => (
        <View style={$topLeft}>
            <IconSvg name={IconName.Camera} size={IconSize.Button} fillColor={palette.black} />
        </View>
    ), []);

    const switchButton = useMemo(() => (
        <View style={$bottomRight}>
            <SwitchRow
                labelText={''}
                showExclamation={false}
                isEnabled={armed}
                onValueChange={handleSwitch}
            />
        </View>
    ), [armed, handleSwitch]);

    const renderImage = useMemo(() => {
        if (camera?.uri) {
            return (
                <View style={styles.imageShadow}>
                    <FastImage
                        style={[$image, props.style]}
                        source={{
                            uri: camera.uri,
                            priority: FastImage.priority.normal,
                        }}
                        resizeMode={FastImage.resizeMode.cover}
                    />
                    {switchButton}
                </View>
            );
        }
    }, [camera?.uri, props.style, switchButton]);

    const showPlaceHolder = useMemo(() => {
        if (!camera?.uri) {
            return (
                <View style={[$placeholder, props.placeholderStyle]}>
                    {/*{camera?.isLoading && <Spinner />}*/}
                    {/*{!camera?.isLoading && cameraIcon}*/}
                    {cameraIcon}
                    {switchButton}
                </View>
            );
        }
    }, [camera?.uri, camera?.isLoading, props.placeholderStyle, cameraIcon, switchButton]);

    return (
        <View style={[styles.container, !isColumn && { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg }]}>
            <Text numberOfLines={1} ellipsizeMode='tail' style={$title}>
                {t(partition?.name)}
            </Text>
            <TouchableOpacity onPress={handleOnPress}>
                {renderImage}
                {showPlaceHolder}
            </TouchableOpacity>
        </View>
    );
});

const $title: TextStyle = {
    ...$textSmallWhite,
    ...$textSemiBold,
    maxWidth: WIDTH + 10,
    padding: spacing.xxs,
};

const $topLeft: ViewStyle = {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
};

const $bottomRight: ViewStyle = {
    position: "absolute",
    bottom: 0,
    right: 10,
};

const $image: ImageStyle = {
    height: WIDTH + 10,
    width: WIDTH + 10,
    borderRadius: $borderRadius + 10,
    borderColor: palette.orange,
    borderWidth: 1,
};

const $placeholder: ViewStyle = {
    height: WIDTH + 10,
    width: WIDTH + 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: $borderRadius + 10,
    backgroundColor: palette.transparent,
    borderWidth: 1,
    borderColor: palette.orange,
};

const styles = StyleSheet.create({
    container: {
        minWidth: WIDTH,
        paddingHorizontal: spacing.xs,
        justifyContent: "center",
        flexDirection: "column",
    },
    imageShadow: {
        backgroundColor: palette.black,
        shadowColor: palette.black,
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5,
    },
});

export default RoomImage;
