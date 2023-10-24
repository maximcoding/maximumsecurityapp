import {useEffect, useState} from "react";
import {DeviceEventEmitter} from "react-native";
import {PinCodeScreenParams} from "../screens";
import {ScanDeviceRouteParams} from "../screens/Devices/AddDevice/ScanDevice";


export enum DeviceEventName {
  UpdateDevicePinCode = 'Update Device Pin Code',
  RegisterNewDeviceWithPinCode = 'Register New Device With Pin Code',
  AccessDeviceWithPinCode = 'Access Device With Pin Code'
}

export type ScreenNavigationParams = PinCodeScreenParams | ScanDeviceRouteParams;

export const useDeviceEmitter = () => {

  const [eventName, setEventName] = useState<string>();

  const emitEventScreenParams = (eventName: DeviceEventName, params: ScreenNavigationParams) => DeviceEventEmitter.emit(eventName, params);

  const listenToEvent = (eventName: DeviceEventName, callback: (params: ScreenNavigationParams) => any) => {
    const count = DeviceEventEmitter.listenerCount(eventName);
    console.log('listenToEvent', eventName);
    if (count) {
      console.log(`useDeviceEmitter ${eventName} listeners: `, count);
    }
    if (eventName) {
      setEventName(eventName);
      DeviceEventEmitter.addListener(eventName, callback);
    }
  }

  const removeListeners = () => {
    DeviceEventEmitter.removeAllListeners(eventName)
  };

  useEffect(() => {
    return () => removeListeners();
  }, []);

  return {emitEventScreenParams, listenToEvent}

}
