// should be background task
import {databaseRef, DBEventType} from "./api.service";
import {useAppStore} from "../store";

const listeners = {} as any;
export const listenDevices = (deviceIds: string[], onResponse: (data: any, deviceId: string) => any) => {
  deviceIds.forEach(deviceId => {
    const dbRef = databaseRef(`devices/${deviceId}/reported/alerts/`)
    let listener = listeners[deviceId];
    // stop listen
    if (listener) {
      dbRef.off(DBEventType.value, listeners[deviceId]);
    }
    // listen
    listeners[deviceId] = dbRef.on(DBEventType.childChanged, snapshot => {
      onResponse(snapshot.val(), deviceId);
    });

  });
}


const {devices} = useAppStore.getState();


if (devices) {
  const arr = Object.keys(devices);
  listenDevices(arr, (data, deviceId) => {
    console.log(`device ${deviceId} alert: `, data);
  });
}



//1. When user press learn zone ->
//2. send command to 'zone learn start | stop' /devices/864224060001287/desired/cmd
//3. open listener on // /devices/864224060001287/reported/detectors
//4. open confirm dialog -> to accept detector id to it zone config


// Example of command to arm device
// full arm {pinCode} : UID

// do Arm on whole partition of zones
// part arm {partitionId} {pinCode // roberyCode}

// AFTER DETECTOR ADDED
//AFTER -> zone learn start | stop
// LISTEN DETECTOR RESULT -> /devices/Test_123/reported/detectors/AE57C1


// SEND COMMANDS
// cmd == Command is constructed of 2 parts:
// command : UID
