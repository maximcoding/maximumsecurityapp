import {ListItem} from "@rneui/base";
import {ItemList} from "./ItemList";
import React, {useState} from "react";
import {SearchInput} from "./TextInput/SearchInput";
import {View, ViewStyle} from "react-native";

export type SearchButton = {
  data: any[];
  placeholder: string;
  onSelect: (item: any) => any;
  selected?: any;
}

export const SearchItemList = (props: SearchButton) => {

  const {data, placeholder, onSelect, selected} = props;

  const [filteredItems, setFilteredItems] = useState(data);

  const [expanded, setExpanded] = useState(true);

  const handleOnChange = (value: string) => {
    let str = value?.trim()?.toLocaleLowerCase();
    let filtered = data;
    if (str?.length > 1) {
      filtered = data.filter(item => item?.title.includes(str));
    }
    setExpanded(!!filtered.length)
    setFilteredItems(filtered);
  }


  return (<View style={$scrollContainer}>
    <SearchInput placeholder={placeholder} onChange={(value) => handleOnChange(value)}/>
    <ListItem.Accordion style={$scrollList} isExpanded={expanded}>
      <ItemList selected={selected} onSelect={onSelect} items={filteredItems}/>
    </ListItem.Accordion>
  </View>)
}

const $scrollContainer: ViewStyle = {
  flex: 1,
}
const $scrollList: ViewStyle = {display: 'none',}
