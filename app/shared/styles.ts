import {TextStyle, ViewStyle} from "react-native";
import {fontSize, spacing, typography} from "../theme";
import {palette} from "../theme";


export const $flex1 = {flex: 1};
export const $borderRadius = 8;

export const $grayedOut: ViewStyle = {
    opacity: 0.4,
}

export const $headerHeight = 120;


export const $bottomButton: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 60
}

export const $textCenter: TextStyle = {
    textAlign: 'center'
};

export const $headerTitle: TextStyle = {
    ...$textCenter,
    fontSize: typography.fontSize.large,
    fontWeight: '500',
    color: palette.white
}


export const $pageTitle: TextStyle = {
    ...$headerTitle,
    marginTop: -5,
    fontSize: typography.fontSize.xlarge,
}

export const $backButtonStyle: TextStyle = {
    ...$textCenter,
    fontSize: typography.fontSize.small,
    fontWeight: '500',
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
    fontWeight: '600',
    color: palette.green,
    padding: spacing.md,
}

export const $subtitleStyle: TextStyle = {
    fontSize: typography.fontSize.small,
    fontWeight: '400',
    color: palette.gray0
}

export const $sectionStyle: TextStyle = {
    fontSize: typography.fontSize.small,
    fontWeight: '500',
    color: palette.gray1
}

export const $text: TextStyle = {
    fontWeight: '400',
    fontSize: typography.fontSize.normal,
    color: palette.blackLight,
}

export const $textWhite: TextStyle = {
    ...$text,
    color: palette.white,
}

export const $textGray: TextStyle = {
    ...$text,
    color: palette.gray1,
}

export const $textSmall: TextStyle = {
    ...$text, fontSize: typography.fontSize.small,
}
export const $textSmallWhite: TextStyle = {
    ...$textSmall, color: palette.white,
}
export const $textSmallGray: TextStyle = {
    ...$textSmall, color: palette.gray1,
}

export const $textTiny: TextStyle = {
    ...$text, fontSize: typography.fontSize.mini,
}

export const $textTinyWhite: TextStyle = {
    ...$textTiny, color: palette.white,
}

export const $textBold: TextStyle = {
    fontWeight: 'bold'
}

export const $buttonText: TextStyle = {
    ...$text,
    textAlign: 'center',
    fontWeight: '500',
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
    fontWeight: '500',
    color: palette.white
}

export const $listItemTitle: TextStyle = {
    ...$textWhite,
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
    fontWeight: '600',
    color: palette.gray0
}
export const $listItemValueDisabled: TextStyle = {
    ...$listItemValue,
    color: palette.gray2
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
    paddingRight: spacing.md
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
    paddingHorizontal: spacing.lg,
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

export const $rowCenter: ViewStyle = {
    flexDirection: 'row',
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
