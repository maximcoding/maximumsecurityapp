import PushNotificationIOS, {NotificationRequest} from "@react-native-community/push-notification-ios";
import {INotifyLocaly, ILocalNotificationProps, DefaultPushNotificationObject} from "./local-notification.ts";


export class IOSLocalNotification implements INotifyLocaly {

    object: NotificationRequest = {
        ...DefaultPushNotificationObject,
        id: '-1',
        title: 'Maxims Local :P',
        body: 'missing body for ios',
        category: "", // (optional) default: empty string
    }
    async push(props: ILocalNotificationProps) {
        PushNotificationIOS.addNotificationRequest({
            ...this.object,
            ...props,
            id: props.id + '',
            body: JSON.stringify(props.message)
        });
    }
}
