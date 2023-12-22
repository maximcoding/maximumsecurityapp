import {
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import {
  $rowCenter,
  $screenPadding,
  $screenWithPadding,
  $textGray,
  $textSmallWhite,
  $textWhite
} from "../../../../shared/styles";
import {IconSvg, ScreenX} from "../../../../components";
import React, {useEffect} from "react";
import {palette, spacing} from "../../../../theme";
import {IconName} from "../../../../assets";
import {IconSize} from "../../../../theme/sizing";
import {RedButton} from "../../../../components/Buttons/RedButton";
import {useTranslation} from "react-i18next";
import {useStore} from "../../../../store";
import {Spinner} from "../../../../components/Spinner";
import {SearchItem} from "../../../../components/TextInput/SearchItem";
import {GreenButton} from "../../../../components/Buttons/GreenButton";

export const Partitions = ({navigation}) => {

  const {t} = useTranslation();

  const {height} = useWindowDimensions();
  const {partitions, removePartition, loadPartitions} = useStore();

  const handleSearch = (value) => {
  }
  const handleAdd = () => {
  }
  const handlePress = (id) => {
  }

  useEffect(() => {
    if (partitions) {
      return;
    }
    loadPartitions();
  }, []);

  if (!partitions?.length) {
    return <Spinner/>
  }

  const handleRemove = async (id: string) => removePartition(id);

  const renderLeft = (item, disabled?: boolean) => (
    <TouchableOpacity style={{flex: 1}} onPress={() => handlePress(item.id)}>
      <Text style={disabled ? $textGray : $textWhite}>{item.id}</Text>
    </TouchableOpacity>);

  const renderRight = (item) => (
    <View style={$rowCenter}>
      <View style={{paddingHorizontal: spacing.md}}>
        <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
      </View>
      {item.id && <RedButton title={t('remove')} onPress={() => handleRemove(item.id)}/>}
      {!item.id && <GreenButton title={t('add')} onPress={() => handleAdd()}/>}
    </View>)

  return (<ScreenX preset={'scroll'}
                   contentContainerStyle={[$screenPadding, {paddingVertical: spacing.lg}]}
                   safeAreaEdges={["top", "bottom"]}>

    <View style={$rowCenter}>
      <View style={{flex: 1, paddingBottom: spacing.xs}}>
        <SearchItem iconStyle={{display: 'none'}}
                    placeholderColor={palette.gray0}
                    onChange={handleSearch}/>
      </View>
    </View>
    <ScrollView style={{flex: 1}}>
      {partitions.map((item, index) => (
          <View key={index} style={[{flex: 1, paddingLeft: spacing.md}]}>
            <View style={[$rowCenter, {paddingVertical: spacing.sm}]}>
              {renderLeft(item)}
              {renderRight(item)}
            </View>
          </View>
        )
      )}
      <View key={partitions?.length} style={[{flex: 1, paddingLeft: spacing.md}]}>
        <View style={[$rowCenter, {paddingVertical: spacing.sm}]}>
          {renderLeft({id: 'Partition 1', disabled: true})}
          {renderRight({name: 'Partition 1'})}
        </View>
      </View>
    </ScrollView>
  </ScreenX>)
}

