import {useEffect, useState} from "react";
import {Keyboard} from "react-native";

const useKeyboardListener = () => {

  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [isKeyboardWillOpen, setIsKeyboardWillOpen] = useState(false);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener('keyboardWillShow', () => setIsKeyboardWillOpen(true));
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardOpen(true));
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardOpen(false));

    return () => {
      keyboardWillShowListener.remove();
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return {
    isKeyboardOpen,
    isKeyboardWillOpen,
    setIsKeyboardOpen,
  }
}
export default useKeyboardListener;
