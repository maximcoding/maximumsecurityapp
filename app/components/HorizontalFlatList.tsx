import {useEffect, useRef, useState} from "react";
import {FlatList, TouchableOpacity, View, ViewStyle} from "react-native";
import {ChevronIcon, ChevronIconDir} from "./Header/ChevronIcon";

const RightChevron = ({onPress}) => (
  <TouchableOpacity
    style={$chevronButton}
    onPress={onPress}>
    <ChevronIcon direction={ChevronIconDir.right}></ChevronIcon>
  </TouchableOpacity>
)

const LeftChevron = ({onPress}) => (
  <TouchableOpacity
    style={$chevronButton}
    onPress={onPress}>
    <ChevronIcon direction={ChevronIconDir.left}></ChevronIcon>
  </TouchableOpacity>
)

const $chevronButton: ViewStyle = {
  height: 100,
  alignSelf: 'center',
  flexDirection: 'column',
  justifyContent: 'center',
};

export interface HorizontalFlatListProps {
  data: any[];
  renderItem: (obj: any) => any;
}

export const HorizontalFlatList = ({data, renderItem}: HorizontalFlatListProps) => {

  const flatListRef = useRef(null);

  const [scrollable, setScrollable] = useState(false);

  const scrollLeft = index => {
    if (index >= 1) {
      flatListRef?.current?.scrollToIndex({
        animated: true,
        index: index - 1,
      });
    }
  };

  const scrollRight = index => {
    if (index <= 2) {
      flatListRef?.current?.scrollToIndex({
        animated: true,
        index: index + 1
      });
    }
  };

  useEffect(() => {
    setScrollable(data?.length > 9);
  }, [data])

  return (
    <View style={{
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'center'
    }}>
      {<LeftChevron onPress={scrollLeft}/>}
      <FlatList
        style={{
          flex: 1,
          height: '100%',
          flexWrap: "wrap"
        }}
        contentContainerStyle={$container}
        horizontal={true}
        ref={flatListRef}
        data={data}
        pagingEnabled={true}
        showsVerticalScrollIndicator={true}
        scrollEnabled={true}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
      <RightChevron onPress={scrollRight}/>
    </View>
  );
}

const $container: ViewStyle = {
  flexDirection: 'column',
  flexWrap: "wrap",
  // justifyContent: 'center',
  // flex: 1,
}
