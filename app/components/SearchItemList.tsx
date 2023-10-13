import {ListItem} from "@rneui/base";
import {ItemList} from "./ItemList";
import React, {useState} from "react";
import {SearchInput} from "./TextInput/SearchInput";

export type SearchButton = {
  data: any[];
  placeholder: string;
  onSelect: (item: any) => any;
  selectedIndex?: number;
}

export const SearchItemList = (props: SearchButton) => {

  const {data, placeholder, onSelect, selectedIndex} = props;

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


  return (<>
    <SearchInput placeholder={placeholder} onChange={(value) => handleOnChange(value)}/>
    <ListItem.Accordion
      style={{display: 'none'}}
      isExpanded={expanded}>
      <ItemList selectedIndex={selectedIndex}
                onSelect={onSelect}
                items={filteredItems}/>
    </ListItem.Accordion>
  </>)
}
