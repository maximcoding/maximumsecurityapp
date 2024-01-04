import {ToastAndroid} from "react-native";

export const useAndroidToast = () => {

  const showToast = (text: string) => {
    ToastAndroid.showWithGravityAndOffset(text, ToastAndroid.LONG, ToastAndroid.BOTTOM, 24, 50);
  };

  return {
    showToast
  }
}
