import React, {FC} from "react";
import {Alert, Share, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {fontSize, palette, spacing} from "../../theme";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {useStore} from "../../store/app.store";
import {Avatar} from "../../components/Avatar/Avatar";
import {
    $borderBottom,
    $bottomButton, $disabled, $headerHeight,
    $listItemTitle,
    $screenWithPadding
} from "../../shared/styles";
import {Button, IconSvg, ScreenX} from "../../components";
import {UserName} from "../../components/Avatar/AvatarUserName";
import {DividerGradient} from "../../components/DividerGradient";
import {IconName} from "../../assets";
import {navigate} from "../../navigators";
import {Screen} from "../../components/Screen/Screen";

interface UserMenuScreenProps {
}


export enum USER_MENU_SCREENS {
    UserMenu = 'userMenu',
    UserDetails = 'userDetails',
    Settings = "settings",
    Users = 'users',
    AddAccount = 'addAccount',
    AddNewHub = 'addNewHub',
    AdvancedSettings = 'advancedSettings',
    JoinToSystem = 'joinToSystem'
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

            <View style={{alignItems: 'center'}}>
                <View style={{paddingVertical: spacing.md}}>
                    <Avatar
                        placeholderTop={-15}
                        placeholderHeight={124}
                        placeholderWidth={124}
                        style={{
                            height: 100,
                            width: 100,
                            alignSelf: 'center'
                        }}/>
                </View>
                <UserName style={{fontSize: fontSize.normal}}/>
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
                containerStyle={$listItem}
                onPress={() => navigate(USER_MENU_SCREENS.Settings)}>
                <IconSvg
                    color={palette.white}
                    name={IconName.Settings} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.Settings}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                containerStyle={$listItem}
                onPress={() => navigate(USER_MENU_SCREENS.Users)}>
                <IconSvg name={IconName.Users} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.Users}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem style={$disabled}
                      containerStyle={$listItem}
                      onPress={() => navigate(USER_MENU_SCREENS.AddAccount)}>
                <IconSvg name={IconName.Account} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AddAccount}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem style={$disabled}
                      onPress={() => navigate(USER_MENU_SCREENS.AddNewHub)}
                      containerStyle={$listItem}>
                <IconSvg name={IconName.PlusSmall} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AddNewHub}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(USER_MENU_SCREENS.AdvancedSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.AdvancedSettings} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AdvancedSettings}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem style={$disabled}
                      onPress={() => navigate(USER_MENU_SCREENS.JoinToSystem)}
                      containerStyle={$listItem}>
                <IconSvg name={IconName.JoinSystem} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title>
                        <ListItemTitle title={USER_MENU_SCREENS.JoinToSystem}/>
                    </ListItem.Title>
                </ListItem.Content>
            </ListItem>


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

