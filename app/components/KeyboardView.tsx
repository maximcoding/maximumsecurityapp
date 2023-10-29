import {KeyboardAvoidingView, Text, TouchableWithoutFeedback, View} from "react-native";
import {isIOS} from "../utils";

export const KeyboardView = ({children}) => {

  const handleTap = () => console.log('handleTap');

  return (
    <KeyboardAvoidingView behavior={isIOS ? 'padding' : 'height'}
                          style={{flex: 1}}>
      <TouchableWithoutFeedback
        onPress={handleTap}>
        {children}
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}
