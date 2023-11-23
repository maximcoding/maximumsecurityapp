import {ListItem} from "@rneui/base";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette} from "../../../../theme/themes";
import {$listItem} from "../../../../shared/styles";
import {ListItemTitle} from "../../../../components/ListItem/ListItemTitle";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../../../theme/sizing";
import React from "react";

export const ArmSettings = () => {

  const handlePress = () => {

  }

  return (<>
    <ListItem bottomDivider containerStyle={$listItem}>
      <Icon
        type={IconType.Feather}
        name={'unlock'}
        size={IconSize.ListItem}
        color={palette.green}
      />
      <ListItem.Content onPress={handlePress}>
        <ListItem.Title><ListItemTitle title={'armSettings'}/></ListItem.Title>
        {/*<ListItem.Subtitle><ListItemValue value={t('accessSettings')}/></ListItem.Subtitle>*/}
      </ListItem.Content>
      <ListItem.Chevron/>
    </ListItem>
  </>)

}
