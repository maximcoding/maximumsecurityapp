import React, {useCallback, useEffect, useRef, useState} from "react";
import {isIOS} from "../../utils";
import {Camera, Point, useCameraDevice, useCodeScanner} from "react-native-vision-camera";
import {useIsFocused} from "@react-navigation/native";
import {useIsForeground} from "../../hooks/useIsForeground";
import {Alert, SafeAreaView, StyleSheet, TouchableOpacity, View} from "react-native";
import {useStore} from "../../store/app.store";
import {useDetectorValidator} from "../../hooks/useDetectorValidator";
import {Gesture, GestureDetector} from "react-native-gesture-handler";
import {runOnJS} from "react-native-reanimated";
import {requestAndroidCameraPermission} from "../../utils/permissions";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette, spacing} from "../../theme";
import {IconSize} from "../../theme/sizing";


export const QRCamera = ({navigation, route}) => {

    const {isHub} = route.params;
    const camera = useRef<Camera>(null)

    const setScannedQR = useStore(state => state.setScannedQR);
    const [isCameraInitialized, setIsCameraInitialized] = useState(false);
    const [isActive, setIsActive] = useState(isIOS);
    const [openCamera, setOpenCamera] = useState(false);
    const isFocused = useIsFocused();
    const isForeground = useIsForeground();
    const device = useCameraDevice('back', {
        physicalDevices: [
            'ultra-wide-angle-camera',
            'wide-angle-camera',
            'telephoto-camera'
        ]
    });
    const [scannedValue, setScannerValue] = useState('');
    const {validateValue, inputValid} = useDetectorValidator();
    const [hasPermissions, setHasPermissions] = useState(false);
    const [isValid, setIsValid] = useState(false);

    const validateHub = (value) => /^\d{15}/.test(value);
    const codeScanner = useCodeScanner({
        codeTypes: ['qr'],
        onCodeScanned: (codes) => {
            const value = codes[0]?.value;
            if (isHub) {
                const isHubValid = validateHub(value);
                setIsValid(isHubValid);
                if (!isHubValid) {
                    Alert.alert('Hub QR code is not recognized', scannedValue);
                }
            } else {
                // detectors
                validateValue(value);
            }
            setScannerValue(value);
        },
    });

    const focus = useCallback((point: Point) => {
        const c = camera.current
        if (c == null) return
        // c.focus(point)
    }, []);

    const takePhoto = () => {
        camera.current.takePhoto()
            .then(photo => {
                closeCamera();
            }).catch(err => console.log('takePhoto', err))
    };

    const gesture = Gesture.Tap()
        .onEnd(({x, y}) => {
            runOnJS(focus)({x, y})
        })

    useEffect(() => {
        if (isIOS) {
            return () => {
            };
        }

        let timeout: NodeJS.Timeout;

        if (isCameraInitialized) {
            timeout = setTimeout(() => setIsActive(true), 150);
        }

        setIsActive(false);
        return () => {
            clearTimeout(timeout);
        };
    }, [isCameraInitialized]);


    useEffect(() => {
        if (inputValid) {
            setIsValid(inputValid);
        } else {
            if (!isHub && scannedValue) {
                Alert.alert('QR code is not recognized', scannedValue);
            }
        }
    }, [inputValid, scannedValue]);

    useEffect(() => {
        if (!inputValid && scannedValue) {
            return;
        }
        if (inputValid && scannedValue) {
            takePhoto();
        }
    }, [inputValid, scannedValue]);


    const closeCamera = () => {
        setScannedQR(scannedValue);
        setIsActive(false);
        setOpenCamera(false);
        navigation.goBack();
    };

    useEffect(() => {
        setOpenCamera(isActive && isFocused && isForeground && isCameraInitialized);
    }, [isValid, isFocused, isForeground, isCameraInitialized]);

    const onInitialized = useCallback(() => {
        requestAndroidCameraPermission().then(() => {
            setHasPermissions(true);
            setIsCameraInitialized(true);
        }).catch(err => console.log('requestAndroidCameraPermission', err));
    }, []);

    if (device == null) {
        Alert.alert('no camera detected');
        return;
    }


    return (<GestureDetector gesture={gesture}>
        <SafeAreaView style={styles.container}>
            <Camera ref={camera}
                    device={device}
                    photo={true}
                    exposure={-0.5}
                    style={StyleSheet.absoluteFill}
                    codeScanner={codeScanner}
                    isActive={isActive && isFocused && isForeground && isCameraInitialized}
                    onInitialized={onInitialized}/>
            <TouchableOpacity onPress={closeCamera} style={{
                opacity: 0.8,
                top: 80,
                right: 40,
                backgroundColor: palette.blackLight,
                height: 50,
                width: 50,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 40,
            }}>
                <SimpleLineIcon name={'close'} color={palette.white} size={IconSize.BackButton}/>
            </TouchableOpacity>
        </SafeAreaView>
    </GestureDetector>)

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        // padding: spacing.xl,
        backgroundColor: 'red',
        justifyContent: 'flex-end',
    }
});
