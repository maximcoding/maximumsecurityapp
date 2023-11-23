import React, {useState} from 'react';
import {View, Text, FlatList} from 'react-native';
import {CheckBox} from "@rneui/themed";
import {IconSize} from "../theme/sizing";

const MultiSelectComponent = () => {
  const [selectedItems, setSelectedItems] = useState([]);

  const handleItemChange = (item) => {
    const newSelectedItems = [...selectedItems];
    if (selectedItems.includes(item.value)) {
      newSelectedItems.splice(newSelectedItems.indexOf(item.value), 1);
    } else {
      newSelectedItems.push(item.value);
    }
    setSelectedItems(newSelectedItems);
  };

  const renderItem = ({item}) => {
    return (
      <CheckBox
        size={IconSize.Button}
        iconType="material-community"
        checkedIcon="checkbox-outline"
        uncheckedIcon={'checkbox-blank-outline'}
        title={item.title}
        checked={selectedItems.includes(item.value)}
        onPress={() => handleItemChange(item)}
      />
    );
  };

  return (
    <View>
      <Text>Multi-Select Component</Text>
      <FlatList
        data={[
          {value: 'item1', label: 'Item 1'},
          {value: 'item2', label: 'Item 2'},
          {value: 'item3', label: 'Item 3'},
        ]}
        renderItem={renderItem}
        keyExtractor={(item) => item.value}
      />
    </View>
  );
};

export default MultiSelectComponent;
