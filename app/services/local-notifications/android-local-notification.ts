import PushNotification, {PushNotificationObject} from "react-native-push-notification";
import {
    INotifyLocaly,
    ILocalNotificationProps,
    DefaultPushNotificationObject
} from "./local-notification.ts";


export class AndroidLocalNotification implements INotifyLocaly {

    object: PushNotificationObject = {
        ...DefaultPushNotificationObject,
    };

    push(data: ILocalNotificationProps): any {
        PushNotification.localNotification({
            ...this.object,
            ...data
        });
    }
}
