import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {isRTL} from "../../i18n";
import {palette} from "../../theme";
import React from "react";
import {IconSize} from "../../theme/sizing.ts";

export enum ChevronIconDir {
    left = 'left',
    right = 'right',
    up = 'up',
    down = 'down'
}

export type BackIconProps = {
    visible?: boolean;
    disabled?: boolean;
    direction?: ChevronIconDir;
    styles?: any;
    size?: number
}

export const ChevronIcon = ({
                                size = IconSize.ListItem,
                                visible = false,
                                disabled = false,
                                direction = ChevronIconDir.down
                            }) => {

    const iconDirection = direction || (isRTL ? ChevronIconDir.left : ChevronIconDir.right);

    const iconName = `chevron-${iconDirection}`;

    const color = disabled ? palette.gray2 : palette.white;
    return (<Icon name={iconName || "github"}
                  color={color || "purple"}
                  type={IconType.Feather}
                  size={size || IconSize.ListItem}
    />)

}
