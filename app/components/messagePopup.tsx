import {Alert} from "react-native";


export const MessagePopup = (t: any, title: string, onCancelPress: any, onOKPress: any) => {
  return Alert.alert(t(title), t('apply'), [
    {text: t('ok'), onPress: () => onOKPress()},
    {
      text: t('cancel'),
      onPress: () => onCancelPress(),
      style: 'cancel',
    },
  ], {
    cancelable: true,
    onDismiss: () =>
      Alert.alert('This alert was dismissed by tapping outside of the alert dialog.',
      ),
  },);
}
