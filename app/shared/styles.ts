import {Dimensions, TextStyle, ViewStyle} from "react-native";
import {spacing, typography} from "../theme";
import {palette} from "../theme/themes";

export const $grayedOut: ViewStyle = {
  opacity: 0.4,
}

export const $headerTitleStyle: TextStyle = {
  fontSize: typography.fontSize.large,
  textAlign: 'center',
  alignSelf: 'center',
  // paddingLeft: Dimensions.get('window').width / 10,
  fontWeight: '500',
  color: palette.text
}

export const $headerBackTitleStyle: TextStyle = {
  fontSize: typography.fontSize.small,
  textAlign: 'center',
  fontWeight: '500',
  color: palette.white
}

export const $titleStyle: TextStyle = {
  fontSize: typography.fontSize.medium,
  textAlign: 'center',
  fontWeight: '600',
  color: palette.title,
  padding: spacing.md,
}

export const $subtitleStyle: TextStyle = {
  fontSize: typography.fontSize.mini,
  fontWeight: '400',
  color: palette.text
}

export const $buttonTextStyle: TextStyle = {
  fontSize: typography.fontSize.medium,
  fontWeight: '500',
  color: palette.text
}

export const $sectionStyle: TextStyle = {
  fontSize: typography.fontSize.small,
  fontWeight: '500',
  color: palette.text
}

export const $textStyle: TextStyle = {
  fontSize: typography.fontSize.small,
  fontWeight: '500',
  color: palette.text
}

export const $textIconItem: TextStyle = {
  fontSize: 12,
  fontWeight: '400',
  color: palette.icon
}


export const $listItem: ViewStyle = {
  backgroundColor: palette.background,
};

export const $accordionTitle: TextStyle = {
  fontSize: typography.fontSize.mini,
  fontWeight: '500',
  color: palette.white
}

export const $listItemTitle: TextStyle = {
  fontSize: typography.fontSize.small,
  fontWeight: '500',
  color: palette.textInput
}
export const $listItemTitleDisabled: TextStyle = {
  ...$listItemTitle,
  color: palette.disabled
}
export const $listItemSubtitle: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '500',
  color: palette.subtitle
}
export const $listItemSubtitleDisabled: TextStyle = {
  ...$listItemSubtitle,
  color: palette.disabled
}
export const $listItemValue: TextStyle = {
  fontSize: typography.fontSize.small,
  fontWeight: '600',
  color: palette.text
}
export const $listItemValueDisabled: TextStyle = {
  ...$listItemValue,
  color: palette.disabled
}

export const $tabBarLabelStyle: TextStyle = {
  // borderRadius: 1,
  // height: 30,
  padding: spacing.xxs,
  // borderWidth: 1,
  fontSize: typography.fontSize.small,
  // borderColor: palette.disabled,
  fontWeight: 'bold',
}

export const $inputLabel: ViewStyle = {
  flexDirection: 'row',
  justifyContent: 'flex-start',
  padding: spacing.xs,
};

export const $screen: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.md
}

export const $screenCenter: ViewStyle = {
  ...$screen,
  flexDirection: "column",
  justifyContent: 'center',
}

export const $textError: TextStyle = {
  ...$listItemTitle,
  textAlign: 'center',
  color: palette.danger
}


const $errorMessage: ViewStyle = {
  position: "absolute",
  backgroundColor: palette.white,
  borderWidth: 1,
  borderRadius: 5,
  top: 100,
  left: 20
}

export const $listValueIcon: ViewStyle = {
  paddingLeft: spacing.sm,
}

export const $listValueButton: ViewStyle = {
  flexDirection: "row",
}

export const $accordionListItemIcon: ViewStyle = {
  paddingRight: spacing.md
}


export const $pinLock: ViewStyle = {
  flexDirection: 'row'
}
