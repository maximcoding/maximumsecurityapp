import Clipboard from '@react-native-clipboard/clipboard';

export const useClipBoard = () => {
  const copyToClipboard = (value: any) => {
    Clipboard.setString(JSON.stringify(value))
  }
  return {
    copyToClipboard
  }
}
