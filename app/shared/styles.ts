import {TextStyle, ViewStyle} from "react-native";
import {spacing, typography} from "../theme";
import {palette} from "../theme/themes";

export const $grayedOut: ViewStyle = {
  opacity: 0.4,
}

export const $headerTitleStyle: TextStyle = {
  fontSize: typography.fontSize.small,
  textAlign: 'center',
  alignSelf: 'center',
  fontWeight: '500',
  color: palette.text
}

export const $headerBackTitleStyle: TextStyle = {
  fontSize: typography.fontSize.tiny,
  textAlign: 'center',
  fontWeight: '500',
  color: palette.text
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

export const $buttonStyle: TextStyle = {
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
  backgroundColor: palette.button,
};

export const $accordionTitle: TextStyle = {
  fontSize: typography.fontSize.mini,
  fontWeight: '500',
  color: palette.white
}

export const $listItemTitle: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '500',
  color: palette.white
}
export const $listItemTitleDisabled: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '500',
  color: palette.disabled
}
export const $listItemSubtitle: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '500',
  color: palette.subtitle
}
export const $listItemSubtitleDisabled: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '500',
  color: palette.disabled
}
export const $listItemValue: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '600',
  color: palette.text
}
export const $listItemValueDisabled: TextStyle = {
  fontSize: typography.fontSize.tiny,
  fontWeight: '600',
  color: palette.disabled
}

export const $inputLabel: ViewStyle = {
  flexDirection: 'row',
  justifyContent: 'flex-start',
  padding: spacing.xs,
};

export const $screenCenter: ViewStyle = {
  flex: 1,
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
