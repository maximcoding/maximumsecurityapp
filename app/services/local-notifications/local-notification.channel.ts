import PushNotification, {ChannelObject, Importance} from "react-native-push-notification";

export class LocalNotificationChannel {

    private readonly channelObject: ChannelObject = {
        channelId: "channelmaximum", // (required)
        channelName: "channelmaximum", // (required)
        channelDescription: "A channel for notifications..", // (optional) default: undefined.
        playSound: false, // (optional) default: true
        soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
        importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
        vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
    };

    constructor() {
        PushNotification.createChannel(this.channelObject,
            (created) => console.log(`createChannel '${created}'`)); // (optional) callback returns whether the channel was created, false means it already existed.);
    }
}
