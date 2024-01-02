import React, {ReactNode} from "react";
import {useTranslation} from "react-i18next";
import {Modal, Text, TextStyle, TouchableWithoutFeedback, View, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../theme";
import {$borderRadius, $text, $textSmallGray} from "../../shared/styles";
import {DividerGradient} from "../DividerGradient";
import {Button} from "../Buttons/Button";

export type ConfirmModalProps = {
  title: string;
  isVisible: boolean;
  onDismiss: (data?: any) => any;
  onConfirm: (data?: any) => any;
  children: ReactNode;
  leftText?: string;
  rightText?: string;
  modalStyle?: ViewStyle | ViewStyle[];
  onShow?: (data?: any) => any;
  animationType?: ModalAnimationType
}
export type ModalAnimationType = "none" | "slide" | "fade" | undefined;

export const ConfirmModal = (props: ConfirmModalProps) => {

  const {t} = useTranslation();

  const {
    isVisible,
    title,
    leftText = 'no',
    rightText = 'yes',
    children,
    modalStyle,
    animationType = 'fade'
  } = props;


  const handleLeft = () => {
    const {onDismiss} = props;
    onDismiss && onDismiss()
  }

  const handleRight = () => {
    const {onConfirm} = props;
    onConfirm && onConfirm();
  }

  const handleOnShow = () => {
    const {onShow} = props;
    onShow && onShow();
  }

  return (<TouchableWithoutFeedback onPress={handleLeft}>

    <Modal visible={isVisible}
           onShow={handleOnShow}
           animationType={animationType} transparent={true} onRequestClose={handleLeft}>

      <View style={[$modalStyle, modalStyle]}>
        <Text style={$modalTitle}>{t(title)}</Text>

        <DividerGradient/>

        <View style={{flex: 1, alignItems: 'flex-start'}}>
          {children}
        </View>

        <View style={$bottomButtons}>

          <Button style={$buttonLeft}
                  textStyle={$buttonLeftText}
                  title={t(leftText)} onPress={handleLeft}/>

          <Button
            style={$buttonRight}
            textStyle={$buttonRightText}
            title={t(rightText)}
            onPress={handleRight}/>
        </View>
      </View>
    </Modal>
  </TouchableWithoutFeedback>)
}

const $modalStyle: ViewStyle = {
  width: '85%',
  top: '40%',
  alignSelf: 'center',
  backgroundColor: 'white',
  padding: spacing.md,
  borderRadius: $borderRadius,
  height: 220
};

const $modalTitle: TextStyle = {
  ...$text,
  fontSize: fontSize.medium,
  textAlign: 'center',
  fontWeight: 'bold',
  paddingBottom: spacing.xs,
};
const $bottomButtons: ViewStyle = {flexDirection: 'row', width: '100%', justifyContent: 'space-between'};
const $buttonLeft: ViewStyle = {width: '46%', height: 32, borderColor: palette.blackLight};
const $buttonLeftText: TextStyle = {...$textSmallGray, color: palette.black};
const $buttonRight: ViewStyle = {...$buttonLeft, backgroundColor: palette.orange, borderColor: palette.transparent};
const $buttonRightText: TextStyle = {...$textSmallGray, color: palette.white};
