import '../../firebase.config';
import {messaging} from "../../firebase.config";
import {LocalNotification, LocalNotificationPriority} from "./local-notifications/local-notification.ts";
import {LocalNotificationChannel} from "./local-notifications/local-notification.channel.ts";
import {LocalNotificationConfig} from "./local-notifications/local-notification.config.ts";
import {Platform} from "react-native";

// messaging().subscribeToTopic('weather').then(() => console.log('Subscribed to topic!'));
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
let channel = null;
let config = null;
let localNotification = null;

if (Platform.OS !== 'windows') {
    channel = new LocalNotificationChannel();
    config = new LocalNotificationConfig();
    localNotification = new LocalNotification();
}
export const setupFirebaseMessaging = async () => {

    if (Platform.OS === 'windows') {
        return;
    }
    // Handle background messages
    messaging().setBackgroundMessageHandler(async remoteMessage => {
        if (remoteMessage) {
            console.log('Message handled in the background!', remoteMessage);
        }
    });
    messaging().onNotificationOpenedApp(remoteMessage => {
        if (remoteMessage) {
            console.log('onNotificationOpenedApp:', remoteMessage);
        }
    });
}

export const onFirebaseNotificationInit = async (onMessage: (remoteMessage: any) => any, onError: (err: any) => any) => {
    // Handle notification when the app is opened from a quit state
    if (Platform.OS === 'windows') {
        return;
    }
    return messaging().getInitialNotification().then(onMessage).catch(onError);
}


// Handle foreground messages
export const onFirebaseMessage = (callBack: (message: any) => any) => {
    messaging().onMessage(async remoteMessage => {
        if (remoteMessage) {
            const message = JSON.parse(`${remoteMessage?.data?.body}`);
            // localNotification.push({title: 'hi body', message, id: '111', priority: LocalNotificationPriority.min});
            callBack && callBack(message);
        }
    });
}
