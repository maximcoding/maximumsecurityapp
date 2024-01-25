import {Screen} from "../../components/Screen/Screen";
import {$listItem, $screenWithPadding} from "../../shared/styles";
import {ListItem} from "@rneui/base";
import {navigate} from "../../navigators";
import {NAVIGATIONS} from "../index";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import React from "react";

export const UserSettings = () => {
  return (<Screen style={$screenWithPadding}>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AccountStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.Account} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'systemInformation'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AddHubStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.PlusSmall} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'advancedSettings'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'updates'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'partitions'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'users'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'areas'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'cameras'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'transferSystem'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'sensors'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>
      <DividerGradient/>

      <ListItem
        onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
        containerStyle={$listItem}>
        <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'systemDeletion'}/></ListItem.Title>
        </ListItem.Content>
      </ListItem>

      <DividerGradient/>
    </Screen>
  )
}
