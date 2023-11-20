import React from 'react';
import {View, StyleSheet, Dimensions, TextStyle} from 'react-native';
import {fontSize, spacing} from "../../theme";
import {normalize} from "@rneui/themed";
import {palette} from "../../theme";

export type SlideProps = {
  title?: string;
  children: any;
}

const PageWrapper = (props: SlideProps) => {
  const {title, children} = props;
  return (
    <View>
      <View style={styles.slide}>
        <View style={styles.content}>
          {children}
        </View>
      </View>
    </View>
  );
};

const {height} = Dimensions.get('screen');

const styles = StyleSheet.create({
  slide: {
    height,
  },
  header: {},
  content: {
    paddingTop: spacing.lg
  }
});

export const $slideDesc: TextStyle = {
  alignSelf: 'center',
  textAlign: 'center',
  fontSize: fontSize.normal,
  color: palette.white,
}

export default PageWrapper;
