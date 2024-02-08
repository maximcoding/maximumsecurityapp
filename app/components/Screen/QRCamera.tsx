import {useCallback, useEffect, useRef, useState} from "react";
import {isIOS} from "../../utils";
import {Camera, Point, useCameraDevice, useCodeScanner} from "react-native-vision-camera";
import {useIsFocused} from "@react-navigation/native";
import {useIsForeground} from "../../hooks/useIsForeground";
import {Alert, StyleSheet} from "react-native";
import {useStore} from "../../store/app.store";
import {useDetectorValidator} from "../../hooks/useDetectorValidator";
import {Gesture, GestureDetector} from "react-native-gesture-handler";
import {runOnJS} from "react-native-reanimated";


export const QRCamera = ({navigation, route}) => {

  const {isHub} = route.params;
  const camera = useRef<Camera>(null)

  const setScannedQR = useStore(state => state.setScannedQR);
  const [isCameraInitialized, setIsCameraInitialized] = useState(false);
  const [isActive, setIsActive] = useState(isIOS);
  const isFocused = useIsFocused();
  const isForeground = useIsForeground();
  const device = useCameraDevice('back');
  const [scannedValue, setScannerValue] = useState('');
  const {validateValue, inputValid} = useDetectorValidator();
  const [isValid, setIsValid] = useState(false);
  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: (codes) => {
      const value = codes[0]?.value;
      if (isHub) {
        const val = /^\d{15}/.test(value);
        setIsValid(val)
      } else {
        validateValue(value);
      }
      setScannerValue(value);
    },
  });

  const focus = useCallback((point: Point) => {
    const c = camera.current
    if (c == null) return
    c.focus(point)
  }, []);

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
    setIsValid(inputValid);
  }, [inputValid]);

  useEffect(() => {
    if (!isValid && scannedValue) {
      Alert.alert('QR code is not supported', scannedValue);
      return;
    }
    if (isValid && scannedValue) {
      camera.current.takePhoto()
        .then(photo => {
          setScannedQR(scannedValue);
          navigation.goBack();
        })
    }
  }, [isValid, scannedValue])

  const onInitialized = useCallback(() => {
    setIsCameraInitialized(true);
  }, []);

  if (device == null) {
    Alert.alert('no camera detected');
    return;
  }

  return (<GestureDetector gesture={gesture}>
    <Camera ref={camera}
            device={device}
            photo={true}
            exposure={-0.5}
            style={StyleSheet.absoluteFill}
            codeScanner={codeScanner}
            isActive={isActive && isFocused && isForeground && isCameraInitialized}
            onInitialized={onInitialized}/>
  </GestureDetector>)

}
