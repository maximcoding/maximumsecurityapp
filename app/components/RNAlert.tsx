import {Alert as RnAlert} from "react-native";
import {useTranslation} from "react-i18next";


export const RNAlert = (title: string, message?: string,
                        onCancelPress?: any,
                        onOKPress?: any, onDismiss?: () => any) => {

  const {t} = useTranslation();

  const buttons = [];
  if (onOKPress) {
    buttons.push({text: t('ok'), onPress: () => onOKPress && onOKPress()})
  }
  if (onCancelPress) {
    buttons.push({text: t('cancel'), onPress: () => onCancelPress && onCancelPress(), style: 'cancel'})
  }
  const options = {
    cancelable: true,
    userInterfaceStyle: "dark" as any,
    onDismiss: () => onDismiss && onDismiss()
  }

  return RnAlert.alert(t(title),
    t(message), buttons, options);

}

