import React, {ReactNode} from "react";
import {useTranslation} from "react-i18next";
import {Modal, Text, TextStyle, TouchableOpacity, TouchableWithoutFeedback, View, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../theme";
import {$borderRadius, $flex1, $text, $textGray, $textSmallGray} from "../../shared/styles";
import {Button} from "../Buttons/Button";
import {isRTL} from "../../i18n";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../theme/sizing.ts";

export type ConfirmModalProps = {
    title: string;
    isVisible: boolean;
    showClose?: boolean;
    onDismiss: (data?: any) => any;
    onConfirm: (data?: any) => any;
    children: ReactNode;
    leftText?: string;
    rightText?: string;
    rightButtonTextStyle?: TextStyle;
    disableRightButton?: boolean;
    rightButtonStyle?: ViewStyle;
    buttonsContainer?: ViewStyle;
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
        showClose = false,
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
                {showClose && <View style={{alignItems: isRTL ? 'flex-start' : 'flex-end'}}>
                    <TouchableOpacity style={{alignItems: 'center'}} onPress={handleLeft}>
                        <SimpleLineIcon name={'close'} color={palette.gray2} size={IconSize.RoundButton}/>
                    </TouchableOpacity>
                </View>}
                <Text style={$modalTitle}>{t(title)}</Text>

                <View style={{flex: 1, alignItems: 'flex-start'}}>
                    {children}
                </View>

                <View style={[$bottomButtons, props.buttonsContainer]}>

                    {leftText && <Button style={$buttonLeft}
                                         textStyle={$buttonLeftText}
                                         title={t(leftText)} onPress={handleLeft}/>}

                    <Button
                        disabled={props.disableRightButton}
                        style={[$buttonLeft ? {
                            ...$buttonRight,
                            width: '47%'
                        } : $buttonRight, !leftText && $flex1, props.rightButtonStyle]}
                        textStyle={[$buttonRightText, props.rightButtonTextStyle]}
                        title={t(rightText)}
                        onPress={handleRight}/>
                </View>
            </View>
        </Modal>
    </TouchableWithoutFeedback>)
}

const $modalStyle: ViewStyle = {
    width: '85%',
    top: '30%',
    alignSelf: 'center',
    backgroundColor: 'white',
    padding: spacing.xs,
    borderRadius: $borderRadius,
    height: 220
};

const $modalTitle: TextStyle = {
    ...$text,
    fontSize: fontSize.normal,
    textAlign: 'center',
    fontWeight: 'bold',
    paddingBottom: spacing.xs,
};
const $bottomButtons: ViewStyle = {
    flexDirection: 'row', width: '100%',
    justifyContent: 'space-between',
    paddingBottom: spacing.md
};
const $buttonLeft: ViewStyle = {
    width: '46%',
    height: 40,
    borderColor: palette.blackLight
};
const $buttonLeftText: TextStyle = {
    ...$textSmallGray,
    color: palette.black
};
const $buttonRight: ViewStyle = {
    height: 40,
    backgroundColor: palette.orange,
    borderColor: palette.transparent
};
const $buttonRightText: TextStyle = {
    ...$textSmallGray,
    color: palette.white
};
