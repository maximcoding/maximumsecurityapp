import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {palette} from "../../theme/themes";
import {spacing} from "../../theme";
import React, {useCallback, useEffect, useMemo, useState} from "react";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../theme/sizing";
import {useAppStore} from "../../store";
import {useTranslation} from "react-i18next";
import {responsiveSize} from "../../utils/responsive";
import {$borderRadius} from "../../shared/styles";


export interface PinCodeProps {
  value?: number | null;
  maxNumbers?: number;
  onClear: () => void;
  onChange: (code: string) => void;
  placeholderChar?: any;
}

export const PhoneDial = ({value, onChange, onClear, maxNumbers = 4, placeholderChar = "*"}: PinCodeProps) => {

  const {t} = useTranslation();
  const enablePinVisibility = useAppStore(state => state.enablePinVisibility);
  // TODO Pin Code User SettingsScreen
  const [visible, setVisible] = useState(false);
  const [code, setCode] = useState('');
  const [placeholders, setPlaceholders] = useState<any>([]);

  const onDigitPress = useCallback((digit: number) => {
    const calculated = code?.toString() + digit.toString();
    if (calculated.length > maxNumbers) {
      return;
    }
    setCode(calculated);
    onChange(calculated);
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
      places.push("*");
    }
    setPlaceholders(places);
  }

  useEffect(() => {
    init();
  }, [value, maxNumbers])

  return (<>
    <View style={$code}>
      {placeholders?.map((char: any, index: number) => (<Text key={index}
                                                              style={visible ? $codeDigit : !code.charAt(index) ? $codeDigitHidden : $codeDigitHiddenValue}>{visible ? code.charAt(0) : char}</Text>))}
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
                          color={enablePinVisibility ? palette.icon : palette.disabled}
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
  height: 60,
  fontSize: 22,
  fontWeight: '800',
  padding: spacing.md,
  color: palette.text,
  borderColor: palette.background
}

const $codeDigitHidden: TextStyle = {
  height: 60,
  fontSize: 35,
  fontWeight: '300',
  padding: spacing.md,
  color: palette.borderColor,
  borderColor: palette.background
}

const $codeDigitHiddenValue: TextStyle = {
  height: 60,
  fontSize: 35,
  fontWeight: '500',
  padding: spacing.md,
  color: palette.textDark,
  borderColor: palette.background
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
  backgroundColor: palette.button,
  borderWidth: 2,
  borderColor: palette.borderColor,
  alignSelf: "flex-start"
}

const $eyeButton: ViewStyle = {
  backgroundColor: palette.background,
  justifyContent: 'center',
  alignItems: 'center',
  margin: spacing.xs,
}


const $clearButton: ViewStyle = {
  backgroundColor: palette.background,
}

const $clearButtonText: TextStyle = {
  backgroundColor: palette.background,
  color: palette.textDark,
  fontWeight: '600',
  fontSize: 16,
  borderColor: palette.background,
}

const $text: TextStyle = {
  color: palette.text,
  fontSize: 20,
}
