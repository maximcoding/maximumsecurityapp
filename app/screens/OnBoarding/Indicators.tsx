import React from 'react';
import {View, StyleSheet} from 'react-native';
import {palette} from "../../theme/themes";
import {$borderRadius} from "../../shared/styles";

export type IndicatorsProps = {
  indicatorCount?: number;
  currentSlideIndex?: number;
}

const Indicators = ({indicatorCount, currentSlideIndex}: IndicatorsProps) => {
  if (!indicatorCount || false) return null;

  let indicators = [];
  for (let i = 0; i < indicatorCount; i++) {
    indicators.push(i);
  }

  return indicators?.map((indicator, index) => (
    <View
      key={indicator.toString()}
      style={[
        styles.indicator,
        index === currentSlideIndex ? styles.selected : styles.unSelected,
      ]}
    />
  ));
};

const styles = StyleSheet.create({
  indicator: {
    width: 10,
    height: 10,
    borderRadius: $borderRadius,
    marginHorizontal: 5,
  },
  selected: {
    backgroundColor: palette.green,
  },
  unSelected: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: 'white',
  },
});

export default Indicators;
