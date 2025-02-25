import {TextStyle, ViewStyle} from "react-native";
import {fontFamily, fontSize, spacing, typography} from "../theme";
import {palette} from "../theme";
import {responsiveSize} from "../utils/responsive";
import {isRTL} from "../i18n";


export const $flex1 = {flex: 1};
export const $borderRadius = 10;

export const $grayedOut: ViewStyle = {opacity: 0.2}

export const $disabled: ViewStyle = {opacity: 0.5};


export const $headerHeight = responsiveSize(50);


export const $text: TextStyle = {
    fontSize: typography.fontSize.normal,
    fontFamily: typography.fontFamily.proRoundedRegular,
    color: palette.blackLight,
}

export const $textSemiBold: TextStyle = {
    fontFamily: typography.fontFamily.proRoundedSemibold
}
export const $textBold: TextStyle = {
    fontFamily: typography.fontFamily.proRoundedBold
}

export const $textWhite: TextStyle = {
    ...$text,
    color: palette.white,
}

export const $semiColumn: TextStyle[] = [$textWhite, {fontWeight: 'bold'}];
export const $textGray: TextStyle = {
    ...$text,
    color: palette.gray1,
}

export const $textSmall: TextStyle = {
    ...$text,
    fontSize: typography.fontSize.small,
}

export const $textTiny: TextStyle = {
    ...$text,
    fontSize: typography.fontSize.tiny,
}

export const $textMini: TextStyle = {
    ...$text,
    fontSize: typography.fontSize.mini,
}

export const $textSmallWhite: TextStyle = {
    ...$textSmall,
    color: palette.white,
}

export const $textMiniWhite: TextStyle = {
    ...$textTiny,
    color: palette.white,
}

export const $textMiniGray: TextStyle = {
    ...$textMini,
    color: palette.gray1,
}
export const $textSmallGray: TextStyle = {
    ...$textSmall, color: palette.gray1,
}

export const $textSmallGreen: TextStyle = {
    ...$textSmall, color: palette.green2,
}


export const $textTinyWhite: TextStyle = {
    ...$textTiny,
    color: palette.white,
}


export const $bottomButton: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 60
}

export const $textCenter: TextStyle = {
    textAlign: 'center'
};

export const $sectionTitle: TextStyle = {
    ...$text,
    fontSize: typography.fontSize.medium,
    fontFamily: typography.fontFamily.proRoundedSemibold,
    letterSpacing: 1.1,
    color: palette.white
}

export const $headerTitle: TextStyle = {
    ...$text,
    ...$textCenter,
    fontSize: typography.fontSize.medium,
    fontFamily: typography.fontFamily.proRoundedSemibold,
    color: palette.white,
}


export const $pageTitle: TextStyle = {
    ...$text,
    ...$textCenter,
    color: palette.white,
    fontSize: typography.fontSize.large,
    fontFamily: typography.fontFamily.proRoundedSemibold,
    width: '100%',
}

export const $backButtonStyle: TextStyle = {
    ...$textCenter,
    fontSize: typography.fontSize.small,
    color: palette.white
}

export const $buttonToTheBottom: ViewStyle = {
    flex: 1,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-end'
};

export const $titleStyle: TextStyle = {
    ...$textCenter,
    fontSize: typography.fontSize.medium,
    color: palette.green,
    padding: spacing.md,
}

export const $subtitleStyle: TextStyle = {
    ...$textSmallWhite,
    color: palette.gray0
}

export const $sectionStyle: TextStyle = {
    fontSize: typography.fontSize.small,
    color: palette.gray1
}

export const $buttonText: TextStyle = {
    ...$text,
    textAlign: 'center',
    fontFamily: typography.fontFamily.proDisplaySemibold,
    fontSize: fontSize.medium,
}

export const $buttonTextWhite: TextStyle = {
    ...$buttonText, ...$textWhite,
    backgroundColor: palette.transparent,
    borderColor: palette.white
}

export const $textIconItem: TextStyle = {
    ...$textSmall, color: palette.green
}

export const $listItem: ViewStyle = {
    backgroundColor: palette.black,
};

export const $accordionTitle: TextStyle = {
    fontSize: typography.fontSize.mini,
    color: palette.white
}

export const $listItemTitle: TextStyle = {
    ...$textSmallWhite,
    color: palette.white
}
export const $listItemTitleDisabled: TextStyle = {
    ...$listItemTitle,
    color: palette.gray2
}
export const $listItemSubtitle: TextStyle = {
    ...$textSmallWhite,
    color: palette.white
}
export const $listItemSubtitleDisabled: TextStyle = {
    ...$listItemSubtitle,
    color: palette.gray2
}
export const $listItemValue: TextStyle = {
    fontSize: typography.fontSize.small,
    ...$textSmallWhite,
    color: palette.white
}
export const $listItemValueDisabled: TextStyle = {
    ...$listItemValue,
    ...$textSmall,
}

export const $tabBarLabelStyle: TextStyle = {
    // borderRadius: 1,
    // height: 30,
    padding: spacing.xxs,
    // borderWidth: 1,
    fontSize: typography.fontSize.small,
    // borderColor: palette.disabled,
}

export const $inputLabel: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    padding: spacing.xxs,
};

export const $textError: TextStyle = {
    ...$listItemTitle,
    ...$textCenter,
    color: palette.orange
}


const $errorMessage: ViewStyle = {
    position: "absolute",
    backgroundColor: palette.white,
    borderWidth: 1,
    borderRadius: $borderRadius,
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
    paddingRight: isRTL ? 0 : spacing.md,
    paddingLeft: isRTL ? spacing.md : 0,
}

export const $underLine: TextStyle = {
    textDecorationLine: 'underline',
}

export const $borderBottom: TextStyle = {
    borderBottomWidth: 1,
    borderBottomColor: palette.white,
}


export const $pinLock: ViewStyle = {
    flexDirection: 'row'
}

export const $background: ViewStyle = {backgroundColor: palette.black}
export const $shadowBlack: ViewStyle = {
    shadowColor: '#000',
    shadowOffset: {
        width: 0,
        height: -10,
    },
    shadowOpacity: 0.7,
    shadowRadius: 1.43,
    elevation: 4
}
export const $glowingShadow = {
    shadowColor: palette.white,
    backgroundColor: palette.white,
    borderRadius: 10,
    shadowOffset: {
        width: 0,
        height: -100,
    },
    shadowOpacity: 0.4,
    shadowRadius: 1.43,
    elevation: 30,
}
export const $shadowWhite: ViewStyle = {
    shadowColor: palette.white,
    shadowOffset: {
        width: 0,
        height: 10,
    },
    shadowOpacity: 1,
    shadowRadius: 1.41,
    elevation: 10
}

export const $scrollScreen: ViewStyle = {
    zIndex: 1
};


export const $screenPadding: ViewStyle = {
    paddingHorizontal: spacing.md,
}

export const $modalPadding: ViewStyle = {
    paddingHorizontal: spacing.xs,
}

export const $screen: ViewStyle = {
    flex: 1,
    ...$background,
}

export const $screenWithPadding: ViewStyle = {
    ...$screen,
    ...$screenPadding
}

export const alignSelfCenter$: ViewStyle = {
    alignSelf: 'center'
}

export const $row: ViewStyle = {flexDirection: 'row'};
export const $rowCenter: ViewStyle = {
    ...$row,
    alignItems: 'center'
};

export const $columnCenter: ViewStyle = {
    flex: 1,
    flexDirection: "column",
    alignItems: 'center',
    justifyContent: 'center'
};


export const $screenCenter: ViewStyle = {
    ...$screen,
    flexDirection: "column",
    justifyContent: 'center',
}

export const $screenOverlayCenter: ViewStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
}
