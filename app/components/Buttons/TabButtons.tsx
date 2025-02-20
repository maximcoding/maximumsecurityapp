import {Animated, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import React from "react";
import {$textSmallGray} from "../../shared/styles";
import {palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {useStore} from "../../store/app.store";

export type TabButtonProps = {
    routes: any[];
    selectedIndex: number,
    onPress: (i: number) => any,
    t?: any,
    tabBarStyle: ViewStyle[] | ViewStyle;
    buttonStyle: ViewStyle[] | ViewStyle;
    buttonStyleText: TextStyle[] | TextStyle;
    activeButtonStyle: ViewStyle[] | ViewStyle;
    activeButtonTextStyle: TextStyle[] | TextStyle;
}

export const TabButtons = (props: TabButtonProps) => {

    const {t} = useTranslation();

    const {
        routes,
        selectedIndex,
        onPress,
        tabBarStyle,
        buttonStyle,
        buttonStyleText,
        activeButtonStyle,
        activeButtonTextStyle
    } = props;

    const handleTabPress = (i) => {
        onPress && onPress(i);
    }

    const textStyles = (i) => i === selectedIndex ? [$activeText, activeButtonTextStyle] : [$text, buttonStyleText];
    const buttonStyles = (i) => i === selectedIndex ? [$activeButtonStyle, activeButtonStyle] : [$buttonStyle, buttonStyle];

    const TabBar = () => <View style={[$tabBarStyle, tabBarStyle]}>
        {routes && routes.map(({title}, i) => {
            return <TouchableOpacity key={i}
                                     style={buttonStyles(i)}
                                     onPress={() => handleTabPress(i)}>
                <Animated.Text style={textStyles(i)}>{t(title)}</Animated.Text>
            </TouchableOpacity>
        })}
    </View>;

    return <TabBar/>
}

const $text: TextStyle = {
    ...$textSmallGray,
    color: palette.gray2
};
const $activeText: TextStyle = {
    ...$text,
    color: palette.white
};
export const $tabBarStyle: ViewStyle = {
    marginTop: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
    // flex: 1,
    alignItems: 'center',
    marginHorizontal: spacing.md,
    paddingVertical: spacing.xxxs,
    // maxWidth: 90
};
const $activeButtonStyle: TextStyle = {
    ...$buttonStyle,
    borderBottomWidth: 1,
    borderColor: palette.white
};
