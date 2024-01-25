import {ToastAndroid} from "react-native";

export const useAndroidToast = () => {

  const showToast = (text: string) => {
    ToastAndroid.showWithGravityAndOffset(text, ToastAndroid.SHORT, ToastAndroid.TOP, 24, 50);
  };

  return {
    showToast
  }
}
