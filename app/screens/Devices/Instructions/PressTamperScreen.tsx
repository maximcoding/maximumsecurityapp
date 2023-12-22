import {Animated, Easing, View, ViewStyle} from "react-native";
import {Avatar} from "../../../components/Avatar/Avatar";
import {ImageSvg} from "../../../assets";
import {spacing} from "../../../theme";
import React, {useEffect, useRef} from "react";
import {$headerHeight, $screenWithPadding} from "../../../shared/styles";
import {Button} from "../../../components";
import {navigate} from "../../../navigators";
import {SCREENS} from "../../index";
import {useApiService} from "../../../services/api.service";
import {useStore} from "../../../store";
import {PageTitle} from "../../../components/Titles/PageTitle";
import {defaultZoneObject} from "../../../types/zone";

export const PressTamperScreen = () => {

  const {uid, selectedHubId} = useStore();
  const {
    addZone,
    addDetector,
    removeReportedDetectors,
    listenReportedDetector,
    zoneLearn
  } = useApiService();

  const {sequence, timing} = Animated;

  const handAnimation = useRef(new Animated.Value(0)).current;
  const springAnimation = useRef(new Animated.Value(0)).current;


  const onReportedDetector = async (res) => {
    const newZone = defaultZoneObject();
    const createdZoneId = await addZone(selectedHubId, newZone)
    await addDetector(uid, selectedHubId, createdZoneId, {id: res.id, type: res.type});
    // const detectorAdded = {hubId, mode, code: parseInt(code)};
    // navigate(SCREENS.AddDetectorDeviceSuccess, detectorAdded);
    // navigate(SCREENS.AddDetectorDeviceSuccess);
  }

  const onZoneLearnResponse = (res) => {
    if (!res.contains('OK')) {
      console.error('ZONE LEARN FAILED');
    }
  };

  useEffect(() => {
    removeReportedDetectors(selectedHubId);
    listenReportedDetector(selectedHubId, onReportedDetector);
    zoneLearn(uid, selectedHubId, onZoneLearnResponse);
  }, []);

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

  const handleContinue = () => {
    navigate(SCREENS.AddDetectorDeviceSuccess);
  };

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
      <View style={$buttons}>
        <Button onPress={handleContinue} title={'continue'}/>
      </View>
    </View>
  )
}

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  bottom: $headerHeight
}

const avatar$ = {
  height: 72,
  width: 72,
  marginBottom:
  spacing.sm
};
