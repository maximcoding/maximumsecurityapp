import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {fontFamily, fontSize, palette} from "../../theme";
import {spacing} from "../../theme";
import React, {useCallback, useEffect, useState} from "react";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../theme/sizing";
import {useStore} from "../../store/app.store";
import {useTranslation} from "react-i18next";
import {responsiveSize} from "../../utils/responsive";
import {$borderRadius} from "../../shared/styles";

export type PhoneDialProps = {
    value?: number | null;
    maxNumbers?: number;
    onClear: () => void;
    onChange: (code: string) => void;
    placeholderChar?: any;
}

export const PhoneDial = ({value, onChange, onClear, maxNumbers = 4, placeholderChar = "*"}: PhoneDialProps) => {

    const {t} = useTranslation();
    // TODO Pin Code User SettingsScreen
    const enablePinVisibility = useStore(state => state.userSettings.enablePinVisibility);
    const [visible, setVisible] = useState(false);
    const [code, setCode] = useState('');
    const [placeholders, setPlaceholders] = useState<any>([]);

    const onDigitPress = useCallback((digit: number) => {
        const calculated = code?.toString() + digit.toString();
        if (calculated.length > maxNumbers) {
            return;
        }
        setCode(calculated);
        onChange && onChange(calculated);
    }, [code]);

    const onClearPress = () => {
        setCode('')
        onClear();
    }
    const onEyePress = useCallback(() => {
        if (enablePinVisibility) {
            setVisible(!visible)
        }
    }, [visible]);

    const init = () => {
        setCode(String(value))
        setPlaceholders([]);
        const places = [];
        for (let i = 0; i < maxNumbers; i++) {
            places.push(placeholderChar);
        }
        setPlaceholders(places);
    }

    useEffect(() => {
        init();
    }, [value, maxNumbers])

    return (<>
        <View style={$code}>
            {placeholders?.map((char: any, index: number) => (<Text key={index}
                                                                    style={visible ? $codeDigit : !code.charAt(index) ? $codeDigitHidden : $codeDigitHiddenValue}>
                    {visible ? code.charAt(index) || char : char}</Text>
            ))
            }
        </View>
        <View>
            <View style={$row}>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(1)}>
                    <Text style={$text}>1</Text>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(2)}>
                    <Text style={$text}>2</Text>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(3)}>
                    <Text style={$text}>3</Text>
                </TouchableOpacity>
            </View>
            <View style={$row}>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(4)}>
                    <Text style={$text}>4</Text>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(5)}>
                    <Text style={$text}>5</Text>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(6)}>
                    <Text style={$text}>6</Text>
                </TouchableOpacity>
            </View>
            <View style={$row}>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(7)}>
                    <Text style={$text}>7</Text>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(8)}>
                    <Text style={$text}>8</Text>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(9)}>
                    <Text style={$text}>9</Text>
                </TouchableOpacity>
            </View>
            <View style={$rowZero}>
                <TouchableOpacity disabled={!enablePinVisibility}
                                  style={[$button, $eyeButton]} onPress={onEyePress}>
                    <SimpleLineIcon name="eye"
                                    color={enablePinVisibility ? palette.green : palette.gray2}
                                    size={IconSize.RoundButton}/>
                </TouchableOpacity>
                <TouchableOpacity style={$button} onPress={() => onDigitPress(0)}>
                    <Text style={$text}>0</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[$button, $clearButton]} onPress={onClearPress}>
                    <Text style={$clearButtonText}>{t('clear')}</Text>
                </TouchableOpacity>
            </View>
        </View>
    </>)
}

const $code: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
}
const $codeDigit: TextStyle = {
    height: 93,
    fontSize: fontSize.xlarge,
    fontFamily: fontFamily.proRoundedRegular,
    padding: spacing.md,
    color: palette.gray0,
    borderColor: palette.black
}

const $codeDigitHidden: TextStyle = {
    fontSize: 35,
    fontWeight: '300',
    padding: spacing.md,
    color: palette.gray2,
    borderColor: palette.black
}

const $codeDigitHiddenValue: TextStyle = {
    fontSize: 35,
    fontWeight: '500',
    padding: spacing.md,
    color: palette.green,
    borderColor: palette.black
}

const $row: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
}
const $rowZero: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
}

const $button: ViewStyle = {
    width: responsiveSize(45),
    height: responsiveSize(30),
    justifyContent: 'center',
    alignItems: 'center',
    margin: spacing.xs,
    borderRadius: $borderRadius,
    borderColor: palette.gray2,
    // backgroundColor: palette.white,
    borderWidth: 2,
    alignSelf: "flex-start"
}

const $eyeButton: ViewStyle = {
    backgroundColor: palette.black,
    justifyContent: 'center',
    alignItems: 'center',
    margin: spacing.xs,
}


const $clearButton: ViewStyle = {
    backgroundColor: palette.black,
}

const $clearButtonText: TextStyle = {
    backgroundColor: palette.black,
    color: palette.gray2,
    fontFamily: fontFamily.proRoundedRegular,
    fontSize: fontSize.small,
    borderColor: palette.black,
}

const $text: TextStyle = {
    color: palette.gray0,
    fontSize: 20,
}
