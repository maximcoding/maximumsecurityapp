import React from 'react';
import {View, StyleSheet, Dimensions, TextStyle} from 'react-native';
import {HeaderTitle} from "../../components/HeaderTitle";
import {spacing} from "../../theme";
import {normalize} from "@rneui/themed";
import {palette} from "../../theme/themes";

export type SlideProps = {
  title: string;
  children: any;
}

const SlideWrapper = (props: SlideProps) => {
  const {title, children} = props;
  return (
    <View style={styles.slide}>
      <View style={styles.header}>
        <HeaderTitle title={title}/>
      </View>
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
};
const {width, height} = Dimensions.get('screen');
const styles = StyleSheet.create({
  slide: {
    width,
    height,
  },
  header: {
  },
  content: {
    width,
    paddingTop: spacing.lg
  }
});

export const $slideDesc: TextStyle = {
  alignSelf: 'center',
  textAlign: 'center',
  fontSize: normalize(16),
  color: palette.white,
}

export default SlideWrapper;
