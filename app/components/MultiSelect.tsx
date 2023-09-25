import React, {useState} from 'react';
import {View, Text, FlatList, Checkbox} from 'react-native';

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
      <Checkbox
        value={item.value}
        checked={selectedItems.includes(item.value)}
        onChange={() => handleItemChange(item)}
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
