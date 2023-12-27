import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {isRTL} from "../../i18n";
import {palette} from "../../theme";
import React from "react";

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

export const ChevronIcon = (props: BackIconProps) => {

  const {disabled, direction, ...other} = props;

  const iconDirection = direction || (isRTL ? ChevronIconDir.right : ChevronIconDir.left);

  const iconName = `chevron-${iconDirection}`;

  const color = disabled ? palette.gray2 : palette.white;
  return (<Icon name={iconName}
                color={color}
                type={IconType.Feather}
                size={other?.size || 30}
                {...other}/>)

}
