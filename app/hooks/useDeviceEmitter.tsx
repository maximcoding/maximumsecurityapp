import {useEffect, useState} from "react";
import {DeviceEventEmitter} from "react-native";
import {ScanHubQRRouteParams} from "../screens/Hubs/AddHub/ScanHubQR";
import {PinCodeScreenParams} from "../screens/UserDetails/AccessSettingsScreen/PinCodeScreen.tsx";


export enum DeviceEventName {
  GoPageBack = 'GoPageBack',
  GoPageForward = 'GoPageForward',
  BoardingDone = 'BoardingDone',
  DevicesAdded = 'DevicesAdded'
}

export type ScreenNavigationParams = PinCodeScreenParams | ScanHubQRRouteParams;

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
