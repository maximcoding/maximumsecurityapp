import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView, StyleSheet,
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
import {SearchItem} from "../../../../components/TextInput/SearchItem";
import {GreenButton} from "../../../../components/Buttons/GreenButton";
import {defaultPartition, SystemParamPartition} from "../../../../types/systemParams";
import {AddHubState} from "./AllDevices/AddHubState";
import {incrementId} from "../../../../utils/DetectorUtils";
import {Screen} from "../../../../components/Screen/Screen";

export const Partitions = () => {

  const {t} = useTranslation();
  const {partitions, removePartition, addPartition, selectedHubId, setIsLoading} = useStore();

  const [partitionToAdd, setPartitionToAdd] = useState<SystemParamPartition>()

  const [list, setList] = useState<any>([]);

  const handleSearch = (value) => {
    let filtered = partitions;
    if (value.length > 1) {
      filtered = partitions.filter(p => p.name.includes(value?.trim()))
    }
    setList(filtered);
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
    const newPartition = defaultPartition(incrementId(partitions));
    setPartitionToAdd(newPartition);
    setList(partitions);
  }, [partitions]);

  const renderLeft = (item: SystemParamPartition, disabled?: boolean) => (
    <TouchableOpacity style={{flex: 1}} onPress={() => handlePress(item?.id)}>
      <Text style={disabled ? $textGray : $textWhite}>{item?.name}</Text>
    </TouchableOpacity>);

  const renderRight = (item?: SystemParamPartition) => (
    <View style={$rowCenter}>
      <View style={{paddingHorizontal: spacing.md}}>
        <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
      </View>
      {item && <RedButton title={t('remove')} onPress={() => handleRemove(item?.id)}/>}
      {!item && <GreenButton title={t('add')}
                             onPress={handleAdd}/>}
    </View>)

  if (!selectedHubId) {
    return <AddHubState/>
  }

  return (<Screen style={$screenPadding} loaderText={'processing'}>
    <View style={{paddingVertical: spacing.lg}}>
      <SearchItem iconStyle={{display: 'none'}}
                  placeholderColor={palette.gray0}
                  onChange={handleSearch}/>
    </View>
    <ScrollView style={{flex: 1}}>
      {list.map((item, index) => (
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
    </ScrollView>
  </Screen>)
}

