import {useState} from "react";
import {Dialog} from "@rneui/themed";

export interface DialogComponentProps {
  isVisible: boolean;
  setIsVisible: (isVisible: boolean) => boolean;
  title: string;
  content: string;
  rightButton: {
    title: string;
    onPress: () => any;
  },
  leftButton: {
    title: string;
    onPress: () => any;
  },
}

const DialogComponent = ({isVisible, setIsVisible, title, content, rightButton, leftButton}: DialogComponentProps) => {

  const openDialog = () => {
    setIsVisible(true);
  };

  const closeDialog = () => {
    setIsVisible(false);
  };

  return (
    <Dialog
      isVisible={isVisible}
      title={title}
      onBackdropPress={closeDialog}
      actions={[
        {
          text: leftButton.title,
          onPress: leftButton.onPress,
        },
        {
          text: rightButton.title,
          onPress: rightButton.onPress(),
        },
      ]}
    >
      {content || 'No dialog content'}
    </Dialog>
  );
};
