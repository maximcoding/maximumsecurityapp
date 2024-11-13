import {FlatList, Text, TouchableOpacity, View} from "react-native";
import {Screen} from "../../components/Screen/Screen.tsx";
import {$listItem, $screenWithPadding} from "../../shared/styles.ts";
import React, {useState} from "react";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {useTranslation} from "react-i18next";
import {spacing} from "../../theme";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";

export const SelectedCMSScreen = () => {

    const {t} = useTranslation();
    const [subscriptionNumber, setSubscriptionNumber] = useState('');

    const handleSubscriptionNumber = (value: string) => {
        setSubscriptionNumber(value)
    }
    const renderItem = ({item}) => <View>
        <ListItem containerStyle={$listItem}>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={''} oneLine={true}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={() => {
            }}>
                {/*<ListItem.Title><ListItemValue numberOfLines={1} value={t(shabbatStatus)}/></ListItem.Title>*/}
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>
    </View>;

    return (<Screen>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} topDivider={false}>
            <ListItemInput value={subscriptionNumber} onChange={handleSubscriptionNumber} title={t('cmsName')}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} topDivider={false}>
            <ListItemInput value={subscriptionNumber} onChange={handleSubscriptionNumber}
                           title={t('subscriptionNumber')}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} topDivider={false}>
            <ListItemInput value={subscriptionNumber} onChange={handleSubscriptionNumber} title={t('ipAddr')}/>
        </ListItem>
        <DividerGradient/>

        {/*<ListItem containerStyle={$listItem}>*/}
        {/*    <ListItem.Content>*/}
        {/*        <ListItem.Title><ListItemTitle title={t('subscriptionNumber')} oneLine={true}/></ListItem.Title>*/}
        {/*    </ListItem.Content>*/}
        {/*    <TouchableOpacity onPress={() => {*/}
        {/*    }}>*/}
        {/*        /!*<ListItem.Title><ListItemValue numberOfLines={1} value={t(shabbatStatus)}/></ListItem.Title>*!/*/}
        {/*    </TouchableOpacity>*/}
        {/*</ListItem>*/}
        <DividerGradient/>
    </Screen>)
}
