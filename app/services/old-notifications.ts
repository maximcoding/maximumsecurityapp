import {database} from "../../firebase.config";
import {readFirebase} from "./api.service";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PushNotification, {Importance} from 'react-native-push-notification';

const CODES = [
  {id: '000', name: 'SYS_ALARM'},
  {id: '001', name: 'SYS_COMM_FAIL'},
  {id: '002', name: 'SYS_LOW_BAT'},
  {id: '003', name: 'SYS_POWER_DROP'},
  {id: '004', name: 'SYS_RF_JAM'},
  {id: '005', name: 'SYS_ROBBERY_CODE'},
  {id: '006', name: 'SYS_TAMPER'},
  {id: '007', name: 'SYS_WRONG_CODE'},
  {id: '008', name: 'ZONE_DEV_LOSS'},
  {id: '009', name: 'ZONE_TAMPER'},
  {id: '010', name: 'ZONE_ANTI_MASK'},
  {id: '011', name: 'ZONE_DETECT'},
  {id: '012', name: 'ZONE_LOW_BAT'},
  {id: '013', name: 'ZONE_HEAT_DETECT'},
  {id: '014', name: 'ZONE_SMOKE_DETECT'},
  {id: '401', name: 'SYS_ARM_FULL'},
  {id: '456', name: 'SYS_ARM_PARTITION'},
  {id: '403', name: 'SYS_ARM_AUTO'},
];

const sendNotification = (message) => {
  const eventDate = message.split(' - ')[0];
  const eventBody = message.split(' - ')[1].split(', '); //008, 1, Test_123, zone_002
  const [eventName] = CODES.filter((c) => c.id === eventBody[0]);
  console.log('eventName ', eventName);
  const initiator = eventBody[2];
  const zone = eventBody[3];
  const qualifier = eventBody[1] === '1' ? 'event' : eventBody[1] === '3' ? 'event ended' : 'event still relevant/present';
  // eventCode, eventQualifier, userName initiated, zone
  console.log('- ', eventDate);
  console.log('- ', eventBody);
  const fullMessage = `${initiator} is reporting ${eventName.name} ${qualifier} at '${zone}'.`;
  const event = {date: eventDate, eventName: eventName.name, initiator, qualifier, zone};

  PushNotification.createChannel({
      channelId: 'maxsec-channel', // (required)
      channelName: 'Maximum Security Channel Name', // (required)
      channelDescription: 'MaxSec alerts channel description', // (optional) default: undefined.
      playSound: true, // (optional) default: true
      soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
      importance: Importance.HIGH, // (optional) default: 4. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    },
    (created) => console.log(`createChannel returned '${created}'`), // (optional) callback returns whether the channel was created, false means it already existed.
  );

  /* Android Only Properties */
  PushNotification.localNotification({
    channelId: 'maxsec-channel', // (required) channelId, if the channel doesn't exist, notification will not trigger.
    title: 'MaxSec new event',
    message: fullMessage,
  });

  JSON.stringify(event);
};

const getAlertArray = async (userUid) => {
  const allDevices = await readFirebase(`/users/${userUid}/acl/`);
  // @ts-ignore
  const allowedDevices = Object.entries(allDevices).flatMap(([id, device]) => ({id, ...device}));

  const getAlert = async (unitId, userUid) => (await AsyncStorage.getItem(`alert-${userUid}-${unitId}`)) === 'true';

  const armedDevices = await Promise.allSettled(allowedDevices.map((device) =>
      readFirebase(`/devices/${device.id}/reported/configs/sysParams/arm`)
        .then((armed) => ({id: device.id, armed}))
        .catch(() => ({id: device.id, armed: -1})),
    ),
  );

  const newArray = await Promise.all(allowedDevices.map(async (device) => ({
      id: device.id,
      alert: await getAlert(device.id, userUid)
    })),
  );

  const rr = allowedDevices.map((unit) => ({
    ...unit,
    ...armedDevices.find((item) => item?.value?.id === unit.id)?.value,
    ...newArray.find((item) => item.id === unit.id),
  }));
  console.log('🟪 rr: ', rr);

  return rr;
};

const listenEvents = async (user) => {
  try {
    console.log('📣 Trying events subscription');

    // getUserDevicesWithNotificationsEnabled()
    const preunits = await getAlertArray(user);

    const units = preunits
      .filter((unit) => unit.armed === 1 && unit.alert === true)
      .map((unit) => unit.id);

    if (units && units.length > 0) {
      const subscriptionDate = new Date().toISOString();

      console.log('There are alerts, subscribing: ', units);
      units.map((unit) => {
        const ref = database().ref(`/devices/${unit}/reported/alerts/(push)`);
        // This will be triggered once initially and every time the data changes
        ref.on('value', (snapshot) => {
          // console.log('Data: ', snapshot.val());
          console.log('Data: ', snapshot);
          const changedValue = snapshot.val();

          if (!changedValue) {
            return;
          }
          // event extracted date
          const eventDate = changedValue.split(' - ')[0];
          const eventDateObj = new Date(eventDate);
          const subscriptionDateObj = new Date(subscriptionDate);

          // console.log('e: ', eventDateObj, subscriptionDateObj);
          if (eventDateObj > subscriptionDateObj) {
            sendNotification(changedValue);
          }
          // setData(snapshot.val());
        });
      });
    } else {
      console.log('no hay alerts');
    }
  } catch (err) {
    console.log('Errorrrrr ', err.stack);
  }
};
