import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {isRTL} from "../../i18n";
import {palette} from "../../theme/themes";
import {IconSize} from "../../theme/sizing";
import React from "react";

export type BackIconProps = {
  visible?: boolean;
  disabled?: boolean;
  styles?: any;
}

export const BackIcon = ({visible = true, disabled = false, styles}: BackIconProps) => {
  if (visible) {
    return (<Icon name={`chevron-${isRTL ? 'right' : 'left'}`}
                  color={disabled ? palette.disabled : palette.white}
                  type={IconType.Feather}
                  style={styles}
                  size={IconSize.BackButton}/>)
  }
}
