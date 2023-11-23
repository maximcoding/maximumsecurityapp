import {useEffect, useState} from "react";
import {DeviceEventEmitter} from "react-native";
import {PinCodeScreenParams} from "../screens";
import {ScanDeviceRouteParams} from "../screens/Hubs/SelectedHub/AddNewHub/ScanHubQR";


export enum DeviceEventName {
  GoPageBack = 'GoPageBack',
  GoPageForward = 'GoPageForward',
  BoardingDone = 'BoardingDone',
  DevicesAdded = 'DevicesAdded'
}

export type ScreenNavigationParams = PinCodeScreenParams | ScanDeviceRouteParams;

export const useDeviceEmitter = () => {

  const [eventName, setEventName] = useState<string>();

  const emitEventScreenParams = (eventName: DeviceEventName, params: ScreenNavigationParams) => DeviceEventEmitter.emit(eventName, params);

  const listenToEvent = (eventName: DeviceEventName, callback: (params: ScreenNavigationParams) => any) => {
    const count = DeviceEventEmitter.listenerCount(eventName);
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
