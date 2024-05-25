import {Clipboard} from 'react-native';

export const useClipBoard = () => {
  const copyToClipboard = (value: any) => {
    Clipboard.setString(JSON.stringify(value))
  }
  return {
    copyToClipboard
  }
}
