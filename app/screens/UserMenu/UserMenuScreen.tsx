import React, {FC, useLayoutEffect} from "react";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {fontSize, palette, spacing} from "../../theme";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {useStore} from "../../store/app.store";
import {Avatar} from "../../components/Avatar/Avatar";
import {
    $bottomButton,
    $disabled,
    $flex1,
    $screenPadding,
    $screenWithPadding,
    $textSmallGray,
} from "../../shared/styles";
import {Button, IconSvg, ScreenX} from "../../components";
import {UserName} from "../../components/Avatar/AvatarUserName";
import {DividerGradient} from "../../components/DividerGradient";
import {IconName} from "../../assets";
import {navigate} from "../../navigators";
import {Screen} from "../../components/Screen/Screen";
import {NAVIGATIONS} from "../index";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../theme/sizing.ts";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {ScrollView} from "react-native-gesture-handler";

interface UserMenuScreenProps {
    navigation: any;
    route?: any;
}


export enum USER_MENU_SCREENS {
    Users = 'users',
    AccountSettings = 'accountSettings',
    HubSettings = "hubSettings",
    HubReports = "hubReports",
    UserMenu = 'userMenu',
    UserDetails = 'userDetails',
    AddAccount = 'addAccount',
    AddSystem = 'addSystem',
    JoinToSystem = 'joinToSystem',
    SwitchAccount = "switchAccount",
    HubInfo = 'hubInfo',
    HubList = 'hubList',
    Help = 'help',
    ReportProblem = 'reportProblem',
    TermsOfService = 'termsOfService'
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

    return (<ScreenX preset={'scroll'} contentContainerStyle={styles.container}
                     safeAreaEdges={["top", "bottom"]}>
            <ScrollView style={$screenPadding}>

                <View style={styles.avatarContainer}>
                    <View style={styles.avatarInnerContainer}>
                        <Avatar placeholderTop={-15} placeholderHeight={124} placeholderWidth={124}
                                style={styles.avatar}/>
                    </View>
                    <UserName style={{fontSize: fontSize.normal}}/>
                </View>

                <ListItem
                    containerStyle={styles.listItem}
                    onPress={() => navigate(USER_MENU_SCREENS.AccountSettings)}>
                    <IconSvg color={palette.white} name={IconName.Account} width={30} height={30}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AccountSettings}/></ListItem.Title>
                    </ListItem.Content>
                    <ChevronIcon size={IconSize.Button}/>
                </ListItem>
                <DividerGradient/>

                {/*<ListItem*/}
                {/*    containerStyle={styles.listItem}*/}
                {/*    onPress={() => navigate(USER_MENU_SCREENS.HubInfo)}>*/}
                {/*    <IconSvg color={palette.white} name={IconName.HubInfo} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubInfo}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}

                {/*<ListItem*/}
                {/*    containerStyle={styles.listItem}*/}
                {/*    onPress={() => navigate(USER_MENU_SCREENS.HubList)}>*/}
                {/*    <IconSvg color={palette.white} name={IconName.HubList} fillColor={palette.white} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubList}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}

                {/*<ListItem*/}
                {/*    containerStyle={styles.listItem}*/}
                {/*    onPress={() => navigate(USER_MENU_SCREENS.Help)}>*/}
                {/*    <IconSvg color={palette.white} name={IconName.Helper} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.Help}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}


                {/*<ListItem containerStyle={styles.listItem} onPress={() => navigate(USER_MENU_SCREENS.ReportProblem)}>*/}
                {/*    <IconSvg color={palette.white} name={IconName.ReportProblem} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.ReportProblem}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}

                {/*<ListItem containerStyle={styles.listItem} onPress={() => navigate(USER_MENU_SCREENS.TermsOfService)}>*/}
                {/*    <IconSvg color={palette.white} name={IconName.TermsOfService} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.TermsOfService}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}

                {selectedHubId &&
                    <ListItem containerStyle={styles.listItem} onPress={() => navigate(USER_MENU_SCREENS.HubSettings)}>
                        <IconSvg color={palette.white} name={IconName.HubInfo} width={30} height={30}/>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubSettings}/></ListItem.Title>
                        </ListItem.Content>
                        <ChevronIcon size={IconSize.Button}/>
                    </ListItem>}
                {selectedHubId && <DividerGradient/>}

                {selectedHubId &&
                    <ListItem containerStyle={styles.listItem} onPress={() => navigate(USER_MENU_SCREENS.HubList)}>
                        <IconSvg color={palette.white} name={IconName.HubList} width={30} height={30}/>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubList}/></ListItem.Title>
                        </ListItem.Content>
                        <ChevronIcon size={IconSize.Button}/>
                    </ListItem>}
                {selectedHubId && <DividerGradient/>}

                {/*{selectedHubId && <ListItem*/}
                {/*    containerStyle={styles.listItem}*/}
                {/*    onPress={() => navigate(USER_MENU_SCREENS.HubReports)}>*/}
                {/*    <IconSvg color={palette.white} name={IconName.Report} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.HubReports}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*    <ChevronIcon size={IconSize.Button}/>*/}
                {/*</ListItem>}*/}
                {/*{selectedHubId && <DividerGradient/>}*/}

                <ListItem onPress={() => navigate(NAVIGATIONS.AddHubStack)} containerStyle={styles.listItem}>
                    <IconSvg name={IconName.PlusSmall} width={30} height={30}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.AddSystem}/></ListItem.Title>
                    </ListItem.Content>
                </ListItem>
                <DividerGradient/>

                {/*<ListItem onPress={() => navigate(USER_MENU_SCREENS.SwitchAccount)} containerStyle={styles.listItem}>*/}
                {/*    <Icon type={IconType.Feather} name={'refresh-cw'} size={IconSize.Button} color={palette.white}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.SwitchAccount}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}

                {/*<ListItem style={$disabled} onPress={() => navigate(USER_MENU_SCREENS.JoinToSystem)}*/}
                {/*          containerStyle={styles.listItem}>*/}
                {/*    <IconSvg name={IconName.JoinSystem} width={30} height={30}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title>*/}
                {/*            <ListItemTitle title={USER_MENU_SCREENS.JoinToSystem}/>*/}
                {/*        </ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*</ListItem>*/}
            </ScrollView>
            <View style={[$bottomButton, $screenPadding]}>
                <Button onPress={handleLogout} title={'logout'}/>
            </View>
        </ScreenX>
    );
};

const styles = StyleSheet.create({
    container: {
        ...
            $flex1
    }
    ,
    avatarContainer: {
        alignItems: 'center'
    }
    ,
    avatarInnerContainer: {
        paddingVertical: spacing.md
    }
    ,
    avatar: {
        height: 100,
        width:
            100,
        alignSelf:
            'center'
    }
    ,
    shareButton: {
        position: 'absolute',
        right:
            1
    }
    ,
    listItem: {
        paddingVertical: spacing.md,
        backgroundColor:
        palette.black
    }
});


