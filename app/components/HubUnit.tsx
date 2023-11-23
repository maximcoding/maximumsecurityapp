import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import {$borderRadius, $subtitleStyle} from "../shared/styles";
import Ionicons from "react-native-vector-icons/Ionicons";
import {palette} from "../theme/themes";
import {spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {useStore} from "../store";

export interface HubUnitProps {
  hubId: string;
  status?: DeviceStatus,
  onPress: () => any;
}

export const HubUnit = ({hubId, onPress, status}: HubUnitProps) => {

  const {userProfile, hubs, uid} = useStore(state => state);

  // const fcmTokens = JSON.stringify(Object?.values(userProfile?.fcmTokens));
  // const copyToClipboard = () => Clipboard.setString([]);

  const handleOnPress = async () => {
    // copyToClipboard();
    onPress();
  }

  return (
    <TouchableOpacity style={styles.device} onPress={handleOnPress}>
      {/*<Text style={{color: palette.gray0}} numberOfLines={1}>Device role : {devices[hubId]?.role}</Text>*/}
      {/*<Text style={{color: palette.gray0}} numberOfLines={1}>FCM : {}</Text>*/}
      {/*<Image source={Images.Device} style={styles.backgroundImage}/>*/}
      <Ionicons style={styles.deviceStatus}
                name="checkmark-circle"
                size={24}
                color={DeviceStatus.Armed ? palette.green : palette.white}/>
      <Text style={styles.hubId}>{hubId}</Text>
    </TouchableOpacity>
  );
};

export default HubUnit;

const styles = StyleSheet.create({
  device: {
    backgroundColor: palette.black,
    borderColor: palette.white,
    borderWidth: 5,
    height: 200,
    borderRadius: $borderRadius,
    overflow: 'hidden',
    margin: spacing.sm
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  hubId: {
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
