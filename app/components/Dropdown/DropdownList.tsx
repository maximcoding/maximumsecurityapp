import React, {useState} from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";

const data = [{
  label: 'Item 1', value: '1',
  iconRight: {
    name: 'settings'
  },
  iconLeft: {
    name: 'users'
  }
},
];

export interface DropdownListProps {
  placeholder?: string;
  searchPlaceholder?: string
}

const DropdownList = ({
                        placeholder = 'placeholder',
                        searchPlaceholder = 'Search...',
                      }: DropdownListProps) => {
  const [value, setValue] = useState<any>(null);

  const renderItem = (item: any) => {
    return <View><Text>item here</Text></View>;
  }

  return (
    <Dropdown
      style={styles.dropdown}
      placeholderStyle={styles.placeholderStyle}
      selectedTextStyle={styles.selectedTextStyle}
      inputSearchStyle={styles.inputSearchStyle}
      iconStyle={styles.iconStyle}
      data={data}
      search={false}
      maxHeight={300}
      labelField="label"
      valueField="value"
      placeholder={placeholder}
      searchPlaceholder={searchPlaceholder}
      value={value}
      onChange={item => setValue(item.value)}
      renderLeftIcon={() => (
        <Icon
          type={IconType.Feather}
          color="black"
          style={{paddingHorizontal: spacing.xs}}
          name="search"
          size={IconSize.Button}
        />
      )}
      renderItem={renderItem}
    />
  );
};

export default DropdownList;

const styles = StyleSheet.create({
  dropdown: {
    margin: 16,
    height: 50,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
  },
  icon: {
    marginRight: 5,
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: palette.background,
  },
  textItem: {
    flex: 1,
    fontSize: 16,
    color: palette.text
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});
