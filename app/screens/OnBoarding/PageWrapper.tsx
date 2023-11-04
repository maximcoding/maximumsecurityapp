import React from 'react';
import {View, StyleSheet, Dimensions, TextStyle} from 'react-native';
import {PageTitle} from "../../components/PageTitle";
import {spacing} from "../../theme";
import {normalize} from "@rneui/themed";
import {palette} from "../../theme/themes";

export type SlideProps = {
  title: string;
  children: any;
}

const PageWrapper = (props: SlideProps) => {
  const {title, children} = props;
  return (
    <View style={styles.slide}>
      <View style={styles.header}>
        <PageTitle title={title}/>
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
    // width,
    height,
  },
  header: {
    paddingTop: spacing.md
  },
  content: {
    paddingTop: spacing.lg
  }
});

export const $slideDesc: TextStyle = {
  alignSelf: 'center',
  textAlign: 'center',
  fontSize: normalize(16),
  color: palette.white,
}

export default PageWrapper;
