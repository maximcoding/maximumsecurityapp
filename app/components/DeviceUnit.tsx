import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import {$borderRadius, $subtitleStyle} from "../shared/styles";
import Ionicons from "react-native-vector-icons/Ionicons";
import {palette} from "../theme/themes";
import {spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {useAppStore} from "../store";

export interface DeviceUnitProps {
  deviceId: string;
  status?: DeviceStatus,
  onPress: () => any;
}

export const DeviceUnit = ({deviceId, onPress, status}: DeviceUnitProps) => {

  const {fcmTokens, devices, uid} = useAppStore(state => state);

  const copyToClipboard = () => Clipboard.setString(JSON.stringify(Object?.values(fcmTokens)));

  const handleOnPress = async () => {
    copyToClipboard();
    onPress();
  }

  return (
    <TouchableOpacity style={styles.device} onPress={handleOnPress}>
      <Text style={{color: palette.text}} numberOfLines={1}>Device role : {devices[deviceId]?.role}</Text>
      <Text style={{color: palette.text}} numberOfLines={1}>FCM : {Object.values(fcmTokens)}</Text>
      {/*<Image source={Images.Device} style={styles.backgroundImage}/>*/}
      <Ionicons style={styles.deviceStatus}
                name="checkmark-circle"
                size={24}
                color={DeviceStatus.Armed ? palette.acid : palette.white}/>
      <Text style={styles.deviceId}>{deviceId}</Text>
    </TouchableOpacity>
  );
};

export default DeviceUnit;

const styles = StyleSheet.create({
  device: {
    backgroundColor: palette.background,
    borderColor: palette.white,
    borderWidth: 5,
    color: palette.borderColor2,
    height: 200,
    borderRadius: $borderRadius,
    overflow: 'hidden',
    margin: spacing.sm
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  deviceId: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    ...$subtitleStyle,
  },
  deviceStatus: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  }
});
