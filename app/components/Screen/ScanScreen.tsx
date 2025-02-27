import {ScreenX} from "./ScreenX";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {fontSize, palette, spacing} from "../../theme";
import React, {ReactNode, useEffect} from "react";
import {useTranslation} from "react-i18next";
import {
    $headerHeight,
    $headerTitle,
    $subtitleStyle,
    $textSmallWhite,
} from "../../shared/styles";
import {ImageSvg} from "../../assets";
import {normalize} from "@rneui/themed";
import {Avatar} from "../Avatar/Avatar";
import {navigate} from "../../navigators";
import {SCREENS} from "../../screens";
import {useStore} from "../../store/app.store";
import {requestAndroidCameraPermission} from "../../utils/permissions.ts";

export type ScanScreenProps = {
    headerTitle?: string;
    showScanner?: boolean;
    hasPadding?: boolean;
    onScan?: (data: any) => void;
    title?: string;
    subtitle?: string;
    subtitle2?: string;
    counter?: number;
    children: ReactNode;
    isHub?: boolean;
}
export const ScanScreen = (props: ScanScreenProps) => {

    const {
        showScanner,
        onScan,
        children,
        headerTitle,
        title,
        subtitle,
        subtitle2,
        hasPadding = true,
        isHub = false
    } = props;

    const {t} = useTranslation();
    const {scannedQR, setScannedQR} = useStore();

    useEffect(() => {
        if (onScan && scannedQR) {
            onScan(scannedQR);
            setScannedQR(null);
        }
    }, [scannedQR]);

    const onScanPress = () => {
        requestAndroidCameraPermission().then(() => {
        }).catch(err => console.log('requestAndroidCameraPermission', err));
        navigate(SCREENS.QRCamera, {isHub})
    }

    const renderBasket = () => {
        return (<View style={{
            zIndex: 1,
            position: 'absolute',
            bottom: -3,
            alignItems: 'center',
            right: 20
        }}>
            <ImageSvg.Basket/>
            <Text style={[$textSmallWhite, {
                textAlign: 'center',
                fontSize: fontSize.tiny,
                fontWeight: 'bold',
                bottom: 23,
            }]}>{props.counter}</Text>
            <Text style={[$textSmallWhite, {
                fontSize: fontSize.tiny,
                bottom: 17,
                right: 1
            }]}>{t('products')}</Text>
        </View>)
    }

    const ScanButton = () => {
        return (<TouchableOpacity onPress={onScanPress} style={styles.scanner}>
            <View>
                {!!props.counter && renderBasket()}
                <ImageSvg.HubScan/>
            </View>
        </TouchableOpacity>)
    }

    return (<ScreenX preset={'scroll'}>
        <View style={styles.avatarContainer}>
            <Avatar style={{height: 76, width: 76}}
                    placeholderTop={-16}
                    placeholderHeight={102}
                    placeholderWidth={102}/>
        </View>
        <View style={[styles.container, hasPadding && {paddingHorizontal: spacing.md}]}>
            {headerTitle && <View style={styles.headerTitle}>
                <Text style={styles.headerTitle}>{t(headerTitle)}</Text>
            </View>}
            {(title || subtitle || subtitle2) && <View style={styles.titleContainer}>
                {title && <Text style={styles.title}>{t(title)}</Text>}
                {subtitle && <Text style={styles.subTitle}>{subtitle}</Text>}
                {subtitle2 && <Text style={styles.subTitle2}>{subtitle2}</Text>}
            </View>}
            {showScanner && ScanButton()}
            {children}
        </View>

    </ScreenX>)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginBottom: spacing.xs,
        backgroundColor: '#404447',
        borderRadius: 8,
        justifyContent: 'center'
    },
    avatarContainer: {
        zIndex: 2,
        height: 42,
    },
    avatar: {
        // marginVertical: spacing.sm,
        alignSelf: 'center',
        height: 72,
        width: 72
    },
    scanner: {
        alignSelf: 'center',
        paddingVertical: spacing.md,
    },
    headerTitle: {
        fontSize: normalize(20),
        fontWeight: 'bold',
        letterSpacing: 0.7,
        textAlign: 'center',
        color: palette.white,
        paddingTop: 22,
    },
    titleContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
        height: $headerHeight,
        paddingTop: spacing.xl
    },
    title: {
        ...$headerTitle,
        color: palette.white,
        fontWeight: '600',
        letterSpacing: 0.5,
        fontSize: normalize(30),
        paddingTop: 20,
    },
    subTitle: {
        ...$subtitleStyle,
        alignSelf: 'center',
        textAlign: 'center',
        width: 250,
        height: 26,
        color: palette.white,
    },
    subTitle2: {
        ...$subtitleStyle,
        alignSelf: 'center',
        textAlign: 'center',
        width: 250,
        color: palette.white,
    }
})

