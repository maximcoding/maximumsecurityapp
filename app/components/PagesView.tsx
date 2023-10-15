import React, {ReactNode, useRef} from 'react';
import {Animated, StyleSheet, View, useWindowDimensions} from 'react-native';
import {PageIndicator} from 'react-native-page-indicator';
import {palette} from "../theme/themes";
import {spacing} from "../theme";
import {$buttonStyle, Button} from "./Button/Button";
import {Grid, Row} from "react-native-easy-grid";
import {$screen, $screenCenter} from "../shared/styles";
import {Screen} from "./Screen";
import HeaderBackButton from "./HeaderBackButton";
import {SliderBack} from "../screens/OnBoarding/SliderBack";

export interface PagesViewProps {
  pages: any
}

const PagesView = ({pages = []}: PagesViewProps) => {

  const {width, height} = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(0)).current;
  const animatedCurrent = useRef(Animated.divide(scrollX, width)).current;

  const handleContinue = () => {
  }

  if (!pages || !pages.length) return null;

  return (
    <Screen>
      <Grid style={styles.root}>
        <Row size={1}>
          <SliderBack/>
        </Row>
        <Row size={8}>
          <Animated.ScrollView
            horizontal={true}
            pagingEnabled={true}
            showsHorizontalScrollIndicator={false}
            onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollX}}}], {useNativeDriver: true})}>
            {pages.map((page: ReactNode, index: number) => (
              <View key={index}>{page}</View>
            ))}
          </Animated.ScrollView>
        </Row>
        <Row size={1} style={$screen}><Button onPress={() => {
          }} title={'continue'}/>
        </Row>
        <Row size={1} style={{flexDirection: 'column', maxHeight: 50}}>
          <PageIndicator
            variant={'beads'}
            color={palette.white}
            activeColor={palette.active}
            count={pages.length}
            current={animatedCurrent}
          />
        </Row>
      </Grid>
    </Screen>
  );
};


const styles = StyleSheet.create({
  root: {
    backgroundColor: palette.background,
  },
});

export default PagesView;
