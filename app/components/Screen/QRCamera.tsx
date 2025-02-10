import React, {useEffect, useRef, useState} from "react";
import {Alert, SafeAreaView, StyleSheet, TouchableOpacity, Vibration} from "react-native";
import {useIsFocused} from "@react-navigation/native";
import {CameraApi, CameraType, Orientation} from "react-native-camera-kit";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette} from "../../theme";
import {useStore} from "../../store/app.store";
import {useDetectorValidator} from "../../hooks/useDetectorValidator";
import {requestAndroidCameraPermission} from "../../utils/permissions";

export const QRCamera = ({navigation, route}) => {
    const cameraRef = useRef<CameraApi>(null);
    const {isHub} = route.params;
    const setScannedQR = useStore(state => state.setScannedQR);
    const isFocused = useIsFocused();

    const [scannedValue, setScannerValue] = useState('');
    const {validateValue, inputValid} = useDetectorValidator();
    const [isValid, setIsValid] = useState(false);
    const [hasPermissions, setHasPermissions] = useState(false);

    const validateHub = (value) => /^\d{15}/.test(value);

    const onBarcodeScan = (event) => {
        Vibration.vibrate(100);
        console.log('barcode', event.nativeEvent.codeStringValue);
        console.log('codeFormat', event.nativeEvent.codeFormat);

        const value = event.nativeEvent.codeStringValue;
        setScannerValue(value);
        if (isHub) {
            const isHubValid = validateHub(value);
            setIsValid(isHubValid);
            if (!isHubValid) {
                Alert.alert('Hub QR code is not recognized', value);
            }
        } else {
            validateValue(value);
        }
    };

    const closeCamera = () => {
        setScannedQR(scannedValue);
        navigation.goBack();
    };

    useEffect(() => {
        requestAndroidCameraPermission()
            .then(() => setHasPermissions(true))
            .catch(err => console.log("Camera permission error:", err));
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            {hasPermissions && isFocused && (
                <Camera
                    ref={cameraRef}
                    style={styles.cameraPreview}
                    cameraType={CameraType.Back}
                    flashMode={'auto'}
                    zoomMode="on"
                    focusMode="on"
                    torchMode={"off"}
                    laserColor="red"
                    frameColor="white"
                    scanBarcode
                    showFrame
                    onReadCode={onBarcodeScan}
                    onOrientationChange={(e) => {
                        switch (e.nativeEvent.orientation) {
                            case Orientation.LANDSCAPE_LEFT:
                                console.log("Orientation: LANDSCAPE_LEFT");
                                break;
                            case Orientation.LANDSCAPE_RIGHT:
                                console.log("Orientation: LANDSCAPE_RIGHT");
                                break;
                            case Orientation.PORTRAIT:
                                console.log("Orientation: PORTRAIT");
                                break;
                            case Orientation.PORTRAIT_UPSIDE_DOWN:
                                console.log("Orientation: PORTRAIT_UPSIDE_DOWN");
                                break;
                            default:
                                console.log("Orientation Change:", e.nativeEvent);
                                break;
                        }
                    }}
                />
            )}
            <TouchableOpacity onPress={closeCamera} style={styles.closeButton}>
                <SimpleLineIcon name="close" color={palette.white} size={24}/>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

// export const QRCamera = ({navigation, route}) => {
//     return <View/>;
// };
const styles = StyleSheet.create({
    barcodeContainer: {
        flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
    },
    cameraPreview: {
        aspectRatio: 3 / 4,
        width: '100%',
    },
    closeButton: {
        position: "absolute",
        top: 50,
        right: 20,
        backgroundColor: palette.blackLight,
        height: 50,
        width: 50,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 25,
    }
});
