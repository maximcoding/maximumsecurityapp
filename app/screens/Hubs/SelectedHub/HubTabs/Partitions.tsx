import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  $rowCenter,
  $screenPadding,
  $textGray,
  $textWhite
} from "../../../../shared/styles";
import {IconSvg} from "../../../../components";
import React, {useEffect, useState} from "react";
import {palette, spacing} from "../../../../theme";
import {IconName} from "../../../../assets";
import {IconSize} from "../../../../theme/sizing";
import {RedButton} from "../../../../components/Buttons/RedButton";
import {useTranslation} from "react-i18next";
import {useStore} from "../../../../store";
import {Spinner} from "../../../../components/Spinner";
import {SearchItem} from "../../../../components/TextInput/SearchItem";
import {GreenButton} from "../../../../components/Buttons/GreenButton";
import {defaultPartition, SystemParamPartition} from "../../../../types/systemParams";
import {AddHubState} from "./AllDevices/AddHubState";

export const Partitions = () => {

  const {t} = useTranslation();
  const {partitions, removePartition, addPartition, selectedHubId} = useStore();

  const [isLoading, setIsLoading] = useState(true);
  const [partitionToAdd, setPartitionToAdd] = useState<SystemParamPartition>()

  const handleSearch = (value) => {
  }

  const handleAdd = () => {
    if (!selectedHubId) {
      return;
    }
    setIsLoading(true);
    addPartition(partitionToAdd)
      .then(() => {
        setIsLoading(false);
      });
  }

  const handlePress = (id: number) => {
  }

  const handleRemove = async (id: number) => {
    setIsLoading(true);
    removePartition(id);
  }

  useEffect(() => {
    setIsLoading(!partitions);
    const newPartition = defaultPartition(Object.keys(partitions)?.length + 1 || 1);
    setPartitionToAdd(newPartition);
  }, [partitions]);

  const renderLeft = (item: SystemParamPartition, disabled?: boolean) => (
    <TouchableOpacity style={{flex: 1}} onPress={() => handlePress(item.id)}>
      <Text style={disabled ? $textGray : $textWhite}>{item.name}</Text>
    </TouchableOpacity>);

  const renderRight = (item?: SystemParamPartition) => (
    <View style={$rowCenter}>
      <View style={{paddingHorizontal: spacing.md}}>
        <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
      </View>
      {item && <RedButton title={t('remove')} onPress={() => handleRemove(item.id)}/>}
      {!item && <GreenButton title={t('add')}
                             onPress={handleAdd}/>}
    </View>)

  if (!selectedHubId) {
    return <AddHubState/>
  }

  return (
    <SafeAreaView style={{flex: 1, ...$screenPadding}}>
      <View style={{paddingVertical: spacing.lg}}>
        <SearchItem iconStyle={{display: 'none'}}
                    placeholderColor={palette.gray0}
                    onChange={handleSearch}/>
      </View>
      {isLoading && <Spinner style={{paddingTop: 200}}/>}
      {!isLoading && <ScrollView style={{flex: 1}}>
        {(partitions || []).map((item, index) => (
            <View key={index} style={[{flex: 1, paddingLeft: spacing.md}]}>
              <View style={[$rowCenter, {paddingVertical: spacing.sm}]}>
                {renderLeft(item)}
                {renderRight(item)}
              </View>
            </View>
          )
        )}
        {selectedHubId && <View key={partitions?.length} style={[{flex: 1, paddingLeft: spacing.md}]}>
          <View style={[$rowCenter, {paddingVertical: spacing.sm}]}>
            {renderLeft(partitionToAdd, true)}
            {renderRight()}
          </View>
        </View>}
      </ScrollView>}
    </SafeAreaView>
  )
}

