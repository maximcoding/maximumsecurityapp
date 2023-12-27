import {Animated, Easing, Text, TextStyle, View, ViewStyle} from "react-native";
import {Avatar} from "../../../components/Avatar/Avatar";
import {ImageSvg} from "../../../assets";
import {palette, spacing} from "../../../theme";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {$headerHeight, $screenWithPadding} from "../../../shared/styles";
import {Button} from "../../../components";
import {SCREENS} from "../../index";
import {useApiService} from "../../../services/api.service";
import {useStore} from "../../../store";
import {PageTitle} from "../../../components/Titles/PageTitle";
import {useDetectorValidator} from "../../../hooks/useDetectorValidator";
import {useTranslation} from "react-i18next";
import {useFocusEffect} from "@react-navigation/native";
import {decimalTypeToHex} from "../../../utils/DetectorUtils";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../navigators/Home/AddDeviceStack";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {Detector} from "../../../types/detectors";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";

interface PressTamperScreenProps extends AddDeviceStackScreenProps<SCREENS.InstructionsPressTamper> {
  navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.InstructionsPressTamper>,
  route: any;
  onContinue: (zone: Zone, partition: SystemParamPartition) => void;
}

export const PressTamperScreen = (props: PressTamperScreenProps) => {

  const {t} = useTranslation();

  const {uid, selectedHubId} = useStore();

  const {
    removeReportedDetectors,
    listenReportedDetector,
    zoneLearn
  } = useApiService();

  const {sequence, timing} = Animated;
  const [zone, setZone] = useState<Zone>(null);
  const [partition, setPartition] = useState<SystemParamPartition>(null);

  const handAnimation = useRef(new Animated.Value(0)).current;
  const springAnimation = useRef(new Animated.Value(0)).current;

  const {validateValue, validateAndSave, error, setError} = useDetectorValidator();

  const onReportedDetector = async (res) => {

    const hexType = decimalTypeToHex(res.type);
    const hexId = res?.id;

    const value = hexType + '-' + hexId;

    validateValue(hexType + '-' + hexId);

    const onSuccess = (zone: Zone, partition: SystemParamPartition) => {
      setZone(zone);
      setPartition(partition)
    }
    await validateAndSave(value, onSuccess);
  }

  const onZoneLearnResponse = (res) => {
    if (!res.contains('OK')) {
      console.error('ZONE LEARN FAILED');
    }
  };

  const handleContinue = () => {
    const {onContinue} = props;
    onContinue && onContinue(zone, partition);
  };

  const learn = async () => {
    setError('');
    await removeReportedDetectors(selectedHubId);
    await listenReportedDetector(selectedHubId, onReportedDetector);
    zoneLearn(uid, selectedHubId, onZoneLearnResponse);
  }

  useFocusEffect(
    useCallback(() => {
      learn();
    }, [])
  );


  const animate = () => {
    sequence([
      timing(handAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.cubic,
      }),
      timing(handAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.elastic(1),
      }),
      timing(handAnimation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
    ]).start(() => animate());
  }

  const animate2 = () => {
    sequence([
      timing(springAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
      timing(springAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.elastic(1),
      }),
      timing(springAnimation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
    ]).start(() => animate2());
  }

  const animatedHandStyle = {
    transform: [{
      translateY: handAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 100]
      })
    }]
  };
  const animatedSpringStyle = {
    top: 20,
    translateY: springAnimation.interpolate({
      inputRange: [0.2, 1],
      outputRange: [1, 25]
    }),
    scaleY: springAnimation.interpolate({
      inputRange: [0.1, 1],
      outputRange: [1, 0.1]
    })
  }

  useEffect(() => {
    animate();
    animate2();
  }, []);

  return (
    <View style={$screenWithPadding}>
      <View style={{alignItems: 'center'}}>
        <Avatar style={avatar$}/>
        <PageTitle
          style={{fontSize: 24}}
          title={'pressTamper'}/>

        <View style={{alignItems: 'center'}}>

          <Animated.View style={animatedHandStyle}>
            <ImageSvg.PressHand/>
          </Animated.View>

          <Animated.View
            style={animatedSpringStyle}
          >
            <ImageSvg.TamperSpring/>
          </Animated.View>

          <ImageSvg.TamperStage/>
        </View>
      </View>

      <Text style={$error}>{t(error)}</Text>

      <View style={$buttons}>
        <Button disabled={!zone} onPress={handleContinue} title={'continue'}/>
      </View>
    </View>
  )
}

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
}

const avatar$ = {
  height: 72,
  width: 72,
  marginBottom:
  spacing.sm
};

const $error: TextStyle = {
  flexDirection: 'row',
  textAlign: 'center',
  justifyContent: 'center',
  height: 20,
  color: palette.orange,
}
