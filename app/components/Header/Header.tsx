import React from "react";
import {HeaderProps, Header as RnElementsHeader} from "@rneui/base";
import {palette} from "../../theme";
import {$headerHeight} from "../../shared/styles";

const Header = (props: HeaderProps) => {
    return (<RnElementsHeader
        barStyle={'default'}
        containerStyle={[{
            paddingVertical: 0,
            alignContent: 'center',
            borderBottomWidth: 0,
            height: $headerHeight,
        }, props.containerStyle]
        }
        backgroundColor={palette.black}
        backgroundImage={props.backgroundImage}
        backgroundImageStyle={props.backgroundImageStyle}
        rightComponent={props.rightComponent}
        rightContainerStyle={props.rightContainerStyle}
        leftComponent={props.leftComponent}
        centerContainerStyle={[{
            alignContent: 'center',
        }, props.centerContainerStyle]}
        leftContainerStyle={[props.leftContainerStyle]}
        centerComponent={props.centerComponent}
        placement={props.placement}
        {...props}
    />)
}

export default Header;

