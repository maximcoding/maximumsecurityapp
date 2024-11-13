import {FlatList, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {Screen} from "../../components/Screen/Screen.tsx";
import {$listItem, $screenWithPadding, $textSmallGreen, $textSmallWhite, $textWhite} from "../../shared/styles.ts";
import React, {useCallback, useLayoutEffect} from "react";
import {ProductItem} from "../Devices/AddDetector/AllProducts.tsx";
import {ListItem} from "@rneui/base";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {navigate} from "../../navigators";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {HUB_ADVANCED_SETTINGS_NAVIGATIONS} from "./AdvancedSettings.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {palette, spacing} from "../../theme";
import {useHubName} from "../../hooks/useHubName.tsx";
import {useTranslation} from "react-i18next";

export const ReportToCMSScreen = ({navigation}) => {

    const {hubName} = useHubName();
    const {t} = useTranslation();

    const navigateToNew = useCallback(() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.SelectedCMS, {
        isNew: true,
        breadcrumbs: [hubName, t('addCMS')],
    }), []);

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity style={{padding: spacing.sm}}
                                  onPress={navigateToNew}>
                    <IconSvg name={IconName.Plus}
                             color={palette.green}/>
                </TouchableOpacity>
            ),
        })
    }, [navigation]);
    const renderItem = ({item, index}) => <View key={index}>
        <ListItem containerStyle={$listItem}
                  onPress={() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.SelectedCMS, {
                      id: item.id,
                      breadcrumbs: [hubName, item.label],
                  })}>
            <View><Text>{index + 1}</Text></View>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={item.label} oneLine={true}/></ListItem.Title>
            </ListItem.Content>
            <View style={$pencil}>
                <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
            </View>
        </ListItem>
        <DividerGradient/>
    </View>;

    return (<Screen>
        <FlatList
            data={[
                {id: 'item1', label: 'Item 1'},
                {id: 'item2', label: 'Item 2'},
                {id: 'item3', label: 'Item 3'},
            ]}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
        />
    </Screen>)
}


const $pencil: TextStyle = {
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    width: 45,
};
