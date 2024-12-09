import {
    Image,
    StyleSheet,
    TouchableOpacity, View,
} from "react-native";
import React, {useEffect, useState} from "react";
import {BorderGradient} from "../BorderGradient";
import {IconName, ImageSvg} from "../../assets";
import useCameraForUser from "../../hooks/useCameraForUser";
import {Spinner} from "../Spinner";
import {StatusSpinningCircle} from "./StatusSpinningCircle.tsx";
import {IconSvg} from "../IconSvg";
import {IconSize} from "../../theme/sizing";
import {palette} from "../../theme";


export type AvatarProps = {
    style?: any;
    userUrl?: string;
    disableUpload?: boolean;
    placeholderHeight?: number;
    placeholderWidth?: number;
    placeholderTop?: number;
    showCircle?: boolean;

};

const WIDTH = 70;

export const Avatar = (props: AvatarProps) => {

    const {handleCameraShot, uri, isLoading} = useCameraForUser();
    const [imageUri, setImageUri] = useState(uri || props.userUrl);
    const handleOnPress = () => {
        if (props.disableUpload) {
            return;
        }
        handleCameraShot();
    }

    useEffect(() => {
        setImageUri(uri);
    }, [uri]);

    return (<TouchableOpacity
        style={styles.container}
        onPress={handleOnPress}>
        <BorderGradient style={[styles.gradientBorder, props.style]}>
            {imageUri && <Image style={styles.image} source={{uri: imageUri}}/>}
            {props.showCircle && imageUri && <StatusSpinningCircle/>}
            {!imageUri && !isLoading && <ImageSvg.Photo
                style={[styles.uploadAvatar, props.placeholderTop && {top: props.placeholderTop}]}
                height={props.placeholderHeight || 100}
                width={props.placeholderWidth || 100}
            />}
        </BorderGradient>
        {isLoading && <Spinner/>}

    </TouchableOpacity>)
}


const styles = StyleSheet.create({
    container: {
        minWidth: WIDTH,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
    },
    uploadAvatar: {
        position: 'absolute',
        top: -10,
        alignContent: 'center',
        alignSelf: 'center',
    },
    gradientBorder: {
        height: 55,
        width: 55,
        borderRadius: 100
    },
    loader: {
        position: 'absolute',
        alignSelf: 'center',
        minWidth: WIDTH,
        minHeight: WIDTH
    },
    image: {
        height: '100%',
        width: '100%',
        borderRadius: 100,
    }
});
