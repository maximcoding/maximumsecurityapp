import React, {useEffect, useState, useCallback, useMemo} from "react";
import {ScrollView, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {$flex1, $rowCenter, $screenPadding, $textGray, $textSmall, $textWhite} from "../../../../shared/styles";
import {IconSvg} from "../../../../components";
import {palette, spacing} from "../../../../theme";
import {IconName} from "../../../../assets";
import {IconSize} from "../../../../theme/sizing";
import {RedButton} from "../../../../components/Buttons/RedButton";
import {useTranslation} from "react-i18next";
import {useStore} from "../../../../store/app.store";
import {SearchItem} from "../../../../components/TextInput/SearchItem";
import {GreenButton} from "../../../../components/Buttons/GreenButton";
import {defaultPartition, SystemParamPartition} from "../../../../types/systemParams";
import {AddHubState} from "./AllDevices/AddHubState";
import {incrementId} from "../../../../utils/detector-utils";
import {Screen} from "../../../../components/Screen/Screen";
import {ConfirmModal} from "../../../../components/Modal/ConfirmModal";
import {navigate} from "../../../../navigators";
import {SCREENS} from "../../../index";
import {Loader} from "../../../../components/Loader";
import {useUserAcl} from "../../../../hooks/useUserAcl.tsx";
import {UserRole} from "../../../../types";
import {DividerGradient} from "../../../../components/DividerGradient.tsx";
import {isRTL} from "../../../../i18n";

export const Partitions = () => {
    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {partitions, removePartition, addPartition, selectedHubId} = useStore();

    const [partitionToAdd, setPartitionToAdd] = useState<SystemParamPartition>();
    const [list, setList] = useState<SystemParamPartition[]>([]);
    const [isModalVisible, setModalVisible] = useState(false);
    const [partitionToRemove, setPartitionToRemove] = useState<SystemParamPartition>();
    const [isLoading, setIsLoading] = useState(true);

    const handleSearch = useCallback((value: string) => {
        const filtered = partitions.filter(p => p.name.includes(value));
        setList(filtered);
    }, [partitions]);

    const handleEdit = useCallback((partitionId: any) => {
        navigate(SCREENS.PartitionModal, {partitionId});
    }, []);

    const handleAdd = useCallback(async () => {
        if (!selectedHubId) return;
        setIsLoading(true);
        try {
            await addPartition(partitionToAdd);
            setIsLoading(false);
        } catch (err) {
            console.log("addPartition", err);
            setIsLoading(false);
        }
    }, [selectedHubId, partitionToAdd, addPartition]);

    const handleRemove = useCallback((partitionId: any) => {
        const found = partitions.find((p) => p.id === partitionId);
        setPartitionToRemove(found);
        setModalVisible(!!partitionId);
    }, [partitions]);

    const hideModal = useCallback(() => {
        setModalVisible(false);
        setPartitionToRemove(null);
    }, []);

    const confirmRemove = async () => {
        await removePartition(partitionToRemove.id);
        hideModal();
    }

    useEffect(() => {
        setIsLoading(!partitions);
        const newPartition = defaultPartition(incrementId(partitions) as any);
        setPartitionToAdd(newPartition);
        setList(partitions);
    }, [partitions]);

    const handlePress = (id) => {
    }

    const renderLeft = useCallback((item: SystemParamPartition, isLast?: boolean) => (
        <TouchableOpacity style={[$rowCenter, $flex1]} onPress={() => handleEdit(item?.id)}>
            <Text style={[isLast ? $textGray : $textWhite, $flex1]}
                  numberOfLines={1}>{item?.name}</Text>
            {!isRTL && !isLast && (
                <View style={[$pencil]}>
                    <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
                </View>
            )}
        </TouchableOpacity>
    ), []);

    const renderRight = useCallback((item?: SystemParamPartition, isFirst?: boolean, isLast?: boolean) => (
        <View style={[$rowCenter, {paddingRight: spacing.xxs}, isLast ? {paddingLeft: spacing.lg} : {}]}>
            {isRTL && !isLast && (
                <View style={[$pencil]}>
                    <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
                </View>
            )}
            {item && !isLast && (
                <RedButton
                    disabled={isFirst}
                    title={t("remove")}
                    onPress={() => handleRemove(item?.id)}
                />
            )}
            {isLast && <GreenButton title={t("add")} onPress={handleAdd}/>}
        </View>
    ), [handleEdit, handleRemove, handleAdd, t]);

    const renderAddItem = useMemo(() => {
        if (selectedHubId) {
            return (
                <View key={partitions?.length} style={$flexPadding}>
                    <View style={$addItem}>
                        {renderLeft(partitionToAdd, true)}
                        {role !== UserRole.Operator && renderRight(partitionToAdd, false, true)}
                    </View>
                </View>
            );
        }
    }, [selectedHubId, partitions, partitionToAdd, role, renderLeft, renderRight]);

    if (isLoading) {
        return <Loader/>;
    }

    if (!selectedHubId) {
        return <AddHubState/>;
    }

    return (
        <Screen style={$screenPadding} loaderText={"processing"}>
            <ConfirmModal
                isVisible={isModalVisible}
                title={"partitionRemoval"}
                onConfirm={confirmRemove}
                onDismiss={hideModal}
            >
                <Text style={$areYouSureTextStyle}>
                    {t("areYouSureYouWantToRemove")}
                    <Text style={$removeItemStyle}> {partitionToRemove?.name} ? </Text>
                </Text>
            </ConfirmModal>
            <View style={$paddingVerticalLg}>
                <SearchItem
                    iconStyle={{display: "none"}}
                    placeholderColor={palette.gray0}
                    onChange={handleSearch}
                />
            </View>
            <ScrollView style={$flex1}>
                {list.map((item, index) => (
                    <View key={index} style={$flexPadding}>
                        <View style={[$rowItem]}>
                            {renderLeft(item)}
                            {role !== UserRole.Operator && renderRight(item, index === 0, index === partitions.length)}
                        </View>
                        <DividerGradient/>
                    </View>
                ))}
                {renderAddItem}
            </ScrollView>
        </Screen>
    );
};

const $addItem = [$rowCenter, {paddingVertical: spacing.sm}];
const $flexPadding = {...$flex1, paddingLeft: spacing.md};
const $paddingVerticalLg = {paddingVertical: spacing.lg};
const $paddingVerticalSm = {paddingVertical: spacing.sm};

const $rowItem = {...$rowCenter, ...$paddingVerticalSm, $flex1};
const $pencil: TextStyle = {
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    width: 45,
};

const $removeItemStyle: TextStyle = {
    ...$textSmall,
    fontWeight: "bold",
};

const $areYouSureTextStyle: TextStyle = {
    ...$textSmall,
    flex: 1,
    lineHeight: 20,
    justifyContent: "center",
    paddingTop: spacing.xs,
    fontWeight: "500",
};
