import React from "react";
import {ScrollView, TouchableOpacity} from "react-native";
import {ListItem} from "@rneui/base";
import {$listItem} from "../shared/styles";
import {ListItemTitle} from "./ListItem/ListItemTitle";
import {useTranslation} from "react-i18next";
import {IconSvg} from "./IconSvg";
import {IconName} from "../assets";
import {palette} from "../theme";


export type ListItem = {
  image?: any;
  icon?: any;
  title: string;
};
export type ItemListProps = {
  items: ListItem[];
  onSelect: (item: any) => any;
  selected?: any;
}

export const ItemList = (props: ItemListProps) => {

  const {t} = useTranslation();
  const {items, onSelect, selected} = props;

  const handleOnPress = (index: number) => {
    onSelect(items[index]);
  }

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      {items.map((item: ListItem, index: number) => {
        return (
          <TouchableOpacity
            key={index}
            onPress={() => handleOnPress(index)}>
            <ListItem key={index} bottomDivider containerStyle={$listItem}>
              {item.image}
              <ListItem.Content>
                <ListItem.Title><ListItemTitle title={t(item.title)}/></ListItem.Title>
              </ListItem.Content>
              {item?.title === selected?.title && <IconSvg name={IconName.Selected} width={18} height={18} color={palette.green} fillColor={palette.green}/>}
            </ListItem>
          </TouchableOpacity>)
      })}
    </ScrollView>)
}
