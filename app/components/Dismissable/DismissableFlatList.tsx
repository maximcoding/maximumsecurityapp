import React, {useCallback, useState} from "react";
import {GestureHandlerRefContext} from "@react-navigation/stack";
import {FlatList} from "react-native";

const DismissableFlatList = props => {
  const [scrolledTop, setScrolledTop] = useState(true);
  const onScroll = useCallback(({nativeEvent}) => {
    const scrolledTop = nativeEvent.contentOffset.y <= 0;
    setScrolledTop(scrolledTop);
  }, []);

  return (
    <GestureHandlerRefContext.Consumer>
      {ref => (
        <FlatList // from 'react-native-gesture-handler'
          waitFor={scrolledTop ? ref : undefined}
          onScroll={onScroll}
          scrollEventThrottle={16}
          {...props}
        />
      )}
    </GestureHandlerRefContext.Consumer>
  );
};

export default DismissableFlatList;
