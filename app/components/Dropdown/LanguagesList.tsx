import {TextStyle} from "react-native";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import React, {useState} from "react";
import {palette} from "../../theme/themes";
import {ListItem} from "@rneui/base";
import {$buttonTextStyle, $listItem, $listItemTitle} from "../../shared/styles";
import {ListItemTitle} from "../ListItemTitle";
import {useTranslation} from "react-i18next";
import {spacing} from "../../theme";
import {$buttonStyle} from "../Button/Button";
import {Image} from '@rneui/themed';
import {Flags, Images} from "../../assets";

export interface LanguageItemProps {
  title: string;
  image: string;
}

export const LanguagesList = () => {

  const {t} = useTranslation();

  const languages = [{
    title: t('english'),
    image: <Flags.Usa width={30} height={30}/>,
  }, {
    title: t('hebrew'),
    image: <Flags.Israel width={30} height={30}/>
  }];

  const [expanded, setExpanded] = useState(true);

  const handleSelectLanguage = () => {
  }

  return (
    <ListItem.Accordion
      bottomDivider
      containerStyle={$dropdown}
      content={
        <>
          <Icon
            name="search"
            color={palette.disabled}
            type={IconType.Feather}
            style={{paddingRight: spacing.xs}}
            size={IconSize.RoundButton}
          />
          <ListItem.Content>
            <ListItem.Title><ListItemTitle
              style={$dropdownTitle}
              title={'findYourLanguage'}/>
            </ListItem.Title>
          </ListItem.Content>
        </>
      }
      isExpanded={expanded}
      onPress={() => setExpanded(!expanded)}>
      {languages.map(language => {
        return (
          <ListItem bottomDivider containerStyle={$listItem}>
            {language.image}
            <ListItem.Content>
              <ListItem.Title><ListItemTitle title={language.title}/></ListItem.Title>
            </ListItem.Content>
            {/*<ListItemValueButton color={palette.secondary} title={'v'} iconName={'share-alt'} onPress={handleSelectLanguage}/>*/}
          </ListItem>)
      })}
    </ListItem.Accordion>
  );
}

const $dropdown: TextStyle = {
  ...$listItem,
  ...$buttonStyle,
  backgroundColor: palette.white,
}

const $dropdownTitle: TextStyle = {
  ...$listItemTitle,
  color: palette.placeholder,
}

const $item: TextStyle = {
  padding: 17,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: palette.background,
}

const $itemLeftImage: TextStyle = {
  height: 40,
  width: 40
}

const $itemRightImage: TextStyle = {}

const $textTime: TextStyle = {
  flex: 1,
  fontSize: 16,
  color: palette.text
}

