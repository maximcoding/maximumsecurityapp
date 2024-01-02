import {
  ActivityIndicator, Modal,
  SafeAreaView,
  ScrollView, StyleSheet,
  Text, TextStyle,
  TouchableOpacity, TouchableWithoutFeedback,
  View,
} from "react-native";
import {
  $borderRadius,
  $rowCenter, $screenOverlayCenter,
  $screenPadding, $text,
  $textGray, $textSmall, $textSmallGray, $textSmallWhite,
  $textWhite
} from "../../../../shared/styles";
import {Button, IconSvg} from "../../../../components";
import React, {ReactNode, useEffect, useState} from "react";
import {fontSize, palette, spacing} from "../../../../theme";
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
import {ConfirmModal} from "../../../../components/Modal/ConfirmModal";
import {navigate} from "../../../../navigators";
import {SCREENS} from "../../../index";

export const Partitions = () => {

  const {t} = useTranslation();
  const {partitions, removePartition, addPartition, selectedHubId, setIsLoading} = useStore();

  const [partitionToAdd, setPartitionToAdd] = useState<SystemParamPartition>()
  const [list, setList] = useState<any>([]);

  const [isModalVisible, setModalVisible] = useState(false);
  const [partitionToRemove, setPartitionToRemove] = useState<SystemParamPartition>();

  const handleSearch = (value) => {
    const filtered = partitions.filter(p => p.name.includes(value?.trim()))
    setList(filtered);
  }

  const handleEdit = (partitionId: number) => {
    navigate(SCREENS.PartitionModal, {partitionId})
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


  const handleRemove = (partitionId) => {
    const found = partitions.find(p => p.id === partitionId);
    setPartitionToRemove(found)
    setModalVisible(!!partitionId);
  }

  const hideModal = () => {
    setModalVisible(false);
    setPartitionToRemove(null);
  }

  const confirmRemove = async () => {
    await removePartition(partitionToRemove.id);
    hideModal();
  }

  useEffect(() => {
    setIsLoading(!partitions);
    const newPartition = defaultPartition(incrementId(partitions));
    setPartitionToAdd(newPartition);
    setList(partitions);
  }, [partitions]);

  const renderLeft = (item: SystemParamPartition, isLast?: boolean) => (
    <TouchableOpacity style={{flex: 1}} onPress={() => handlePress(item?.id)}>
      <Text style={isLast ? $textGray : $textWhite}>{item?.name}</Text>
    </TouchableOpacity>);

  const renderRight = (item?: SystemParamPartition, isLast?: boolean) => (
    <View style={$rowCenter}>
      {!isLast && <TouchableOpacity onPress={() => handleEdit(item?.id)} style={{paddingHorizontal: spacing.md}}>
        <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
      </TouchableOpacity>}
      {item && !isLast && <RedButton title={t('remove')} onPress={() => handleRemove(item?.id)}/>}
      {isLast && <GreenButton title={t('add')}
                             onPress={handleAdd}/>}
    </View>)

  if (!selectedHubId) {
    return <AddHubState/>
  }


  const renderAddItem = () => {
    if (selectedHubId) {
      return (<View key={partitions?.length} style={[{flex: 1, paddingLeft: spacing.md}]}>
        <View style={[$rowCenter, {paddingVertical: spacing.sm}]}>
          {renderLeft(partitionToAdd, true)}
          {renderRight(partitionToAdd, true)}
        </View>
      </View>)
    }
  }

  return (<Screen style={$screenPadding} loaderText={'processing'}>

    <ConfirmModal isVisible={isModalVisible} title={'partitionRemoval'}
                  onConfirm={confirmRemove}
                  onDismiss={hideModal}>

      <Text style={$areYouSureTextStyle}>{t('areYouSureYouWantToRemove')}
        <Text style={$removeItemStyle}> '{partitionToRemove?.name}'<Text> ? </Text></Text>
      </Text>

    </ConfirmModal>

    <View style={{paddingVertical: spacing.lg}}>
      <SearchItem iconStyle={{display: 'none'}} placeholderColor={palette.gray0} onChange={handleSearch}/>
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
      {renderAddItem()}
    </ScrollView>

  </Screen>)
}

const $removeItemStyle: TextStyle = {
  ...$textSmall,
  fontWeight: 'bold',
};
const $areYouSureTextStyle: TextStyle = {
  ...$textSmall,
  flex: 1,
  lineHeight: 20,
  justifyContent: 'center',
  paddingTop: spacing.xs,
  fontWeight: '500'
}
