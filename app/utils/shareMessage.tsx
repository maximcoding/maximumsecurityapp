import {Alert, Share} from "react-native";
import {useTranslation} from "react-i18next";



export const shareMessage = async (message: string) => {
  const {t} = useTranslation();
  try {
    const result = await Share.share({message: t(message)});
    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // shared with activity type of result.activityType
      } else {
        // shared
      }
    } else if (result.action === Share.dismissedAction) {
      // dismissed
    }
  } catch (error: any) {
    Alert.alert(error.message);
  }
};
