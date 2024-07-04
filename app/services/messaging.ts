import '../../firebase.config';
import PushNotification, {Importance} from 'react-native-push-notification';
import {messaging} from "../../firebase.config";
import {useApiService} from "./api.service";
import {isIOS} from "../utils";
import PushNotificationIOS from "@react-native-community/push-notification-ios";

PushNotification.configure({

    /*  onRegister: function (token) {
        console.log('onRegister TOKEN:', token);
      },
      onNotification: function (notification) {
        console.log('onNotification:', notification);
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      },
      // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
      onAction: function (notification) {
        console.log("ACTION:", notification.action);
        console.log("NOTIFICATION:", notification);
        // process the action
      },

      // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
      onRegistrationError: function (err) {
        console.error(err.message, err);
      },*/

    // IOS ONLY (optional): default: all - Permissions to register.
    permissions: {
        alert: true,
        badge: true,
        sound: true,
    },
    // Should the initial notification be popped automatically
    popInitialNotification: true,

    /**
     * (optional) default: true
     * - Specified if permissions (ios) and token (android and ios) will requested or not,
     * - if not, you must call PushNotificationsHandler.requestPermissions() later
     * - if you are not using remote notification or do not have Firebase installed, use this:
     *     requestPermissions: Platform.OS === 'ios'
     */
    requestPermissions: true,
});

messaging().setBackgroundMessageHandler(async remoteMessage => {

    PushNotification.createChannel({
            channelId: "channelmaximum", // (required)
            channelName: "channelmaximum", // (required)
            channelDescription: "A channel for notifications..", // (optional) default: undefined.
            playSound: false, // (optional) default: true
            soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
            importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
            vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
        },
        (created) => console.log(`createChannel '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
    );
    /* Android Only Properties */
    // PushNotification.localNotification({
    //   channelId: 'channelmaximum', // (required) channelId, if the channel doesn't exist, notification will not trigger.
    //   title: 'Maximum Security Event',
    //   message: JSON.stringify(remoteMessage),
    // });

    if (isIOS) {
        PushNotificationIOS.addNotificationRequest({
            id: '1',
            title: 'Notification IOS title... ',
            body: 'ios body message here ..',
        })
    }

    await sendPushNotification(remoteMessage, 'hubId!!!');

});

export const listenDBAndNotify = async () => {
    await useApiService().listenReportedAlerts((alerts, hubId) => {
        console.log('listenDBAndNotify and sendPushNotification', hubId);
        sendPushNotification(alerts, hubId);
    });
}

const sendPushNotification = async (alerts, hubId) => {
    PushNotification.localNotification({
        /* Android Only Properties */
        channelId: "channelmaximum", // (required) channelId, if the channel doesn't exist, notification will not trigger.
        showWhen: true, // (optional) default: true
        autoCancel: true, // (optional) default: true
        largeIcon: "ic_launcher", // (optional) default: "ic_launcher". Use "" for no large icon.
        largeIconUrl: "https://www.example.tld/picture.jpg", // (optional) default: undefined
        smallIcon: "ic_notification", // (optional) default: "ic_notification" with fallback for "ic_launcher". Use "" for default small icon.
        bigText: "My big text that will be shown when notification is expanded. Styling can be done using HTML tags(see android docs for details)", // (optional) default: "message" prop
        subText: "This is a subText", // (optional) default: none
        bigPictureUrl: "https://www.example.tld/picture.jpg", // (optional) default: undefined
        bigLargeIcon: "ic_launcher", // (optional) default: undefined
        bigLargeIconUrl: "https://www.example.tld/bigicon.jpg", // (optional) default: undefined
        color: "red", // (optional) default: system default
        vibrate: true, // (optional) default: true
        vibration: 300, // vibration length in milliseconds, ignored if vibrate=false, default: 1000
        tag: "some_tag", // (optional) add tag to message
        group: "group", // (optional) add group to message
        groupSummary: false, // (optional) set this notification to be the group summary for a group of notifications, default: false
        ongoing: false, // (optional) set whether this is an "ongoing" notification
        priority: "high", // (optional) set notification priority, default: high
        visibility: "private", // (optional) set notification visibility, default: private
        ignoreInForeground: false, // (optional) if true, the notification will not be visible when the app is in the foreground (useful for parity with how iOS notifications appear). should be used in combine with `com.dieam.reactnativepushnotification.notification_foreground` setting
        shortcutId: "shortcut-id", // (optional) If this notification is duplicative of a Launcher shortcut, sets the id of the shortcut, in case the Launcher wants to hide the shortcut, default undefined
        onlyAlertOnce: false, // (optional) alert will open only once with sound and notify, default: false

        when: null, // (optional) Add a timestamp (Unix timestamp value in milliseconds) pertaining to the notification (usually the time the event occurred). For apps targeting Build.VERSION_CODES.N and above, this time is not shown anymore by default and must be opted into by using `showWhen`, default: null.
        usesChronometer: false, // (optional) Show the `when` field as a stopwatch. Instead of presenting `when` as a timestamp, the notification will show an automatically updating display of the minutes and seconds since when. Useful when showing an elapsed time (like an ongoing phone call), default: false.
        timeoutAfter: null, // (optional) Specifies a duration in milliseconds after which this notification should be canceled, if it is not already canceled, default: null

        messageId: "google:message_id", // (optional) added as `message_id` to intent extras so opening push notification can find data stored by @react-native-firebase/messaging module.

        actions: ["Yes", "No"], // (Android only) See the doc for notification actions to know more
        invokeApp: true, // (optional) This enable click on actions to bring back the application to foreground or stay in background, default: true

        /* iOS only properties */
        category: "", // (optional) default: empty string

        /* iOS and Android properties */
        id: 0, // (optional) Valid unique 32 bit integer specified as string. default: Autogenerated Unique ID
        title: 'Notification from: ' + hubId, // (optional)
        message: 'MAXIM A!!!!!', // (required)
        picture: "https://www.example.tld/picture.jpg", // (optional) Display an picture with the notification, alias of `bigPictureUrl` for Android. default: undefined
        userInfo: {}, // (optional) default: {} (using null throws a JSON value '<null>' error)
        playSound: true, // (optional) default: true
        soundName: "default", // (optional) Sound to play when the notification is shown. Value of 'default' plays the default sound. It can be set to a custom sound such as 'android.resource://com.xyz/raw/my_sound'. It will look for the 'my_sound' audio file in 'res/raw' directory and play it. default: 'default' (default sound is played)
        number: 10, // (optional) Valid 32 bit integer specified as string. default: none (Cannot be zero)
        repeatType: "day", // (optional) Repeating interval. Check 'Repeating Alerts' section for more info.
    });
    if (isIOS) {
        PushNotificationIOS.addNotificationRequest({
            id: '1',
            title: 'Notification from: ' + hubId,
            body: alerts,
        })
    }
};

export const getMessagingToken = async () => {
    try {
        const res = await messaging().registerDeviceForRemoteMessages();
        return await messaging().getToken();
    } catch (e) {
        throw e
    }
}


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


import {NavigationContainerRef} from '@react-navigation/native';

import * as React from 'react';
import {NAVIGATIONS, SCREENS} from "../screens";

export const navigationRef = React.createRef();

export function navigate(name, params) {
    if (navigationRef.current) {
        navigationRef.current.navigate(name, params);
    }
}


export const setupFirebaseMessaging = async () => {
    // Request permission
    const authStatus = await messaging().requestPermission();
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
        console.log('Authorization status:', authStatus);
    }

    // Handle background messages
    messaging().setBackgroundMessageHandler(async remoteMessage => {
        console.log('Message handled in the background!', remoteMessage);
    });

    // Handle foreground messages
    messaging().onMessage(async remoteMessage => {
        console.log('onMessage', remoteMessage.data);
    });

    // Handle notification when the app is opened from a quit state
    messaging().getInitialNotification().then(remoteMessage => {
        if (remoteMessage) {
            console.log(
                'Notification caused app to open from quit state:',
                remoteMessage.notification,
            );
            navigate('Details', {data: remoteMessage.data});
        }
    }).catch(err => console.log('getInitialNotification', err));

    messaging().onNotificationOpenedApp(remoteMessage => {
        console.log('remoteMessage:', remoteMessage.data);
        navigate(NAVIGATIONS.AlertsStack,{message: remoteMessage});
    });
};


setupFirebaseMessaging()
