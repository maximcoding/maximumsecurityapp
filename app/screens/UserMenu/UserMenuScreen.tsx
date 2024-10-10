import React, {FC, useLayoutEffect} from "react";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {fontSize, palette, spacing} from "../../theme";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {useStore} from "../../store/app.store";
import {Avatar} from "../../components/Avatar/Avatar";
import {$bottomButton, $screenWithPadding, $textSmallGray,} from "../../shared/styles";
import {Button, IconSvg} from "../../components";
import {UserName} from "../../components/Avatar/AvatarUserName";
import {DividerGradient} from "../../components/DividerGradient";
import {IconName} from "../../assets";
import {navigate} from "../../navigators";
import {Screen} from "../../components/Screen/Screen";
import {NAVIGATIONS, SCREENS} from "../index";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../theme/sizing.ts";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {isRTL} from "../../i18n";

interface UserMenuScreenProps {
    navigation: any;
    route?: any;
}


export enum USER_MENU_SCREENS {
    Users = 'users',
    UserAccount = 'userAccount',
    HubSettings = "hubSettings",
    HubReports = "hubReports",
    UserMenu = 'userMenu',
    UserDetails = 'userDetails',
    AddAccount = 'addAccount',
    AddNewHub = 'addNewHub',
    JoinToSystem = 'joinToSystem',
    SwitchAccount = "switchAccount"
}

export const UserMenuScreen: FC<UserMenuScreenProps> = ({navigation}) => {

    const {uid, logout, selectedHubId, loadHubs} = useStore();
    const {t} = useTranslation();

    const handleLogout = async () => {
        try {
            logout();
        } catch (e) {
        }
    }


    const account = t('userAccount');
    const languages = t('language');

    const syncHubs = () => {
        if (uid) {
            loadHubs(uid);
        }
    }

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity
                    style={{padding: spacing.sm}}
                    onPress={syncHubs}>
                    <SimpleLineIcon name={'cloud-download'} color={palette.green} size={IconSize.RoundButton}/>
                    <Text style={[$textSmallGray, {fontSize: fontSize.tiny}]}>Sync</Text>
                </TouchableOpacity>
            ),
        })
    }, [navigation]);

    return (<Screen style={$screenWithPadding}>


            <View style={styles.avatarContainer}>
                <View style={styles.avatarInnerContainer}>
                    <Avatar placeholderTop={-15} placeholderHeight={124} placeholderWidth={124} style={styles.avatar}/>
                </View>
                <UserName style={{fontSize: fontSize.normal}}/>
            </View>

            {selectedHubId && <ListItem
                containerStyle={styles.listItem}
                onPress={() => navigate(USER_MENU_SCREENS.UserAccount)}>
                <IconSvg color={palette.white} name={IconName.Account} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.UserAccount}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right} size={IconSize.Button}/>
            </ListItem>}
            {selectedHubId && <DividerGradient/>}

            {selectedHubId &&
                <ListItem containerStyle={styles.listItem} onPress={() => navigate(USER_MENU_SCREENS.HubSettings)}>
                    <IconSvg color={palette.white} name={IconName.AdvancedSettings} width={30} height={30}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubSettings}/></ListItem.Title>
                    </ListItem.Content>
                </ListItem>}
            {selectedHubId && <DividerGradient/>}

            {selectedHubId && <ListItem
                containerStyle={styles.listItem}
                onPress={() => navigate(USER_MENU_SCREENS.HubReports)}>
                <IconSvg color={palette.white} name={IconName.Report} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubReports}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>}
            {selectedHubId && <DividerGradient/>}

            {/*<ListItem style={$disabled} containerStyle={styles.listItem}*/}
            {/*          onPress={() => navigate(USER_MENU_SCREENS.AddAccount)}>*/}
            {/*    <IconSvg name={IconName.Account} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AddAccount}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            <ListItem onPress={() => navigate(NAVIGATIONS.AddHubStack)} containerStyle={styles.listItem}>
                <IconSvg name={IconName.PlusSmall} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AddNewHub}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem onPress={() => navigate(USER_MENU_SCREENS.SwitchAccount)} containerStyle={styles.listItem}>
                <Icon type={IconType.Feather} name={'refresh-cw'} size={IconSize.Button} color={palette.white}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.SwitchAccount}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            {/*<ListItem style={$disabled} onPress={() => navigate(USER_MENU_SCREENS.JoinToSystem)}*/}
            {/*          containerStyle={styles.listItem}>*/}
            {/*    <IconSvg name={IconName.JoinSystem} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title>*/}
            {/*            <ListItemTitle title={USER_MENU_SCREENS.JoinToSystem}/>*/}
            {/*        </ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}

            <View style={$bottomButton}>
                <Button onPress={handleLogout} title={'logout'}/>
            </View>


        </Screen>
    );
};

const styles = StyleSheet.create({
    avatarContainer: {alignItems: 'center'},
    avatarInnerContainer: {paddingVertical: spacing.md},
    avatar: {
        height: 100,
        width: 100,
        alignSelf: 'center'
    },
    shareButton: {
        position: 'absolute',
        right: 1
    },
    listItem: {
        paddingVertical: spacing.md,
        backgroundColor: palette.black
    }
});


