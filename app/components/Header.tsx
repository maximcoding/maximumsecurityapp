import {Grid, Row} from "react-native-easy-grid";
import ScreenBackButton from "./ScreenBackButton";
import {ScreenTitle} from "./ScreenTitle";
import React from "react";
import {$background} from "../shared/styles";
import {ViewStyle} from "react-native";

export const Header = () => {
  return (
    <Grid style={$header}>
      <Row size={1}>
        <ScreenBackButton/>
      </Row>
      <Row size={1} style={{justifyContent: 'center'}}>
        <ScreenTitle title={'registration'}/>
      </Row>
    </Grid>)
}

const $header: ViewStyle = {
  // minHeight: 300,
  ...$background,
}
