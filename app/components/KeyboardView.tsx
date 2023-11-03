import {KeyboardAvoidingView, Text, TouchableWithoutFeedback, View} from "react-native";
import {isIOS} from "../utils";

export const KeyboardView = ({children}) => {

  return (
    <KeyboardAvoidingView behavior={isIOS ? 'padding' : 'height'} style={{flex: 1}}>
      <TouchableWithoutFeedback>
        {children}
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}
