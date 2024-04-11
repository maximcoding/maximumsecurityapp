import React, {FC} from "react";
import {Alert, Share, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette, spacing} from "../../theme";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {useStore} from "../../store/app.store";
import {Avatar} from "../../components/Avatar/Avatar";
import {
    $borderBottom,
    $bottomButton,
    $listItemTitle,
    $screenWithPadding
} from "../../shared/styles";
import {Button, IconSvg, ScreenX} from "../../components";
import {UserName} from "../../components/Avatar/AvatarUserName";
import {DividerGradient} from "../../components/DividerGradient";
import {IconName} from "../../assets";
import {navigate} from "../../navigators";
import {NAVIGATIONS, SCREENS} from "../index";
import {Screen} from "../../components/Screen/Screen";

interface UserMenuScreenProps {
}

export const UserMenuScreen: FC<UserMenuScreenProps> = () => {

    const {uid, logout, userProfile} = useStore();
    const {t} = useTranslation();

    const handleShareButton = async () => {
        try {
            const result = await Share.share({
                title: t('shareUIDMessage'),
                message: t(uid)
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // shared with activity type of result.activityType
                } else {
                    // shared
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
            }
        } catch (error: any) {
            Alert.alert(error.message);
        }
    }

    const handleLogout = async () => logout();


    return (<Screen style={$screenWithPadding}>
            <View style={{alignItems: 'center', paddingVertical: 40}}>
                <View style={{minHeight: 120}}>
                    <Avatar
                        placeholderHeight={108}
                        placeholderWidth={108}
                        style={{height: 92, width: 90, alignSelf: 'center'}}/>
                </View>
                <UserName/>
            </View>

            {/*TODO SHARE BUTTON*/}
            {/*<ListItem bottomDivider containerStyle={$listItem}>*/}
            {/*  <ListItem.Content>*/}
            {/*    <ListItem.Title><ListItemTitle title={'uid'}/></ListItem.Title>*/}
            {/*    <ListItem.Subtitle><ListItemSubtitle title={uid ? uid : ''}/></ListItem.Subtitle>*/}
            {/*  </ListItem.Content>*/}
            {/*  <ListItemValueButton color={palette.orange} title={'share'} iconName={'share-alt'} onPress={handleShareButton}/>*/}
            {/*</ListItem>*/}

            <ListItem
                onPress={() => navigate(SCREENS.UserSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Settings} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'settings'}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(SCREENS.Users)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Users} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'users'}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(NAVIGATIONS.AccountStack)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Account} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'addAccount'}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(NAVIGATIONS.AddHubStack)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.PlusSmall} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'addNewHub'}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(NAVIGATIONS.AdvancedSettingsStack)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'advancedSettings'}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>


            <View style={$bottomButton}>
                <Button onPress={handleLogout} title={'logout'}/>
            </View>

        </Screen>
    );
};

const $logout: TextStyle[] = [$listItemTitle, $borderBottom, {letterSpacing: 0.4, fontWeight: '500'}];


const $listItem: ViewStyle = {
    paddingVertical: spacing.md,
    backgroundColor: palette.black
};

