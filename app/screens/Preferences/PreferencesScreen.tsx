import {Screen} from "../../components/Screen/Screen.tsx";
import {
    $disabled,
    $grayedOut,
    $listItem,
    $listItemTitle,
    $listItemValue,
    $screenWithPadding,
    $textSmallGray
} from "../../shared/styles.ts";
import {useStore} from "../../store/app.store.ts";
import {ListItem} from "@rneui/base";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing.ts";
import {palette} from "../../theme";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {Alert, Share, Text, TouchableOpacity} from "react-native";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {ListItemValueButton} from "../../components/ListItem/ListItemValueButton.tsx";
import {SCREENS} from "../index.ts";
import {LANGUAGES, Languages} from "./Languages.tsx";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {AccessSettingsScreen} from "../UserDetails/AccessSettingsScreen/AccessSettingsScreen.tsx";
import {navigate} from "../../navigators";

export const PreferencesScreen = () => {

    // const {getUs} =  useApiService();
    const {t} = useTranslation();
    const {uid, userProfile, userSettings, selectedHubId} = useStore();
    const [userUID, setUserUID] = useState<string>();
    const [language, setLanguage] = useState<string>();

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

    const handlePhonePress = () => {
        const {phone, phoneVerified} = userProfile;
        if (phone && !phoneVerified) {
            navigate(SCREENS.VerificationCode, {phone});
        }
    }

    const getLanguage = () => {
        const found = LANGUAGES.find(l => l.key === userProfile.language)?.title;
        setLanguage(found);
    }

    useEffect(() => {
        if (userProfile) {
            getLanguage();
        }
    }, [userProfile]);

    return (<Screen style={$screenWithPadding}>


        {selectedHubId && <AccessSettingsScreen hubId={selectedHubId} code={'1233'}/>}
        {selectedHubId && <DividerGradient/>}

        <ListItem containerStyle={$listItem}>
            <Icon type={IconType.Feather} name={'hash'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle style={$listItemTitle} title={'userUID'}/></ListItem.Title>
            </ListItem.Content>
            <ListItemValueButton style={{}} color={palette.orange} title={'shareUID'} iconName={'share-alt'}
                                 onPress={handleShareButton}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={$listItem} onPress={() => navigate(SCREENS.Languages, {isPreferences: true})}>
            <Icon type={IconType.Feather} name={'globe'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle style={$listItemTitle} title={'language'}/></ListItem.Title>
            </ListItem.Content>
            <ListItem.Title><ListItemValue value={t(language)}/></ListItem.Title>
            {LANGUAGES[0].image}
        </ListItem>
        <DividerGradient/>

        {userProfile?.firstName && <ListItem containerStyle={$listItem}>
            <Icon type={IconType.Feather} name={'hash'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle style={$listItemTitle} title={'name'}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={() => {
            }}>
                <ListItem.Title><ListItemValue value={userProfile?.firstName || t('setYourName')}/></ListItem.Title>
            </TouchableOpacity>
        </ListItem>}
        {userProfile?.firstName && <DividerGradient/>}

        <ListItem containerStyle={[$listItem, $disabled]}>
            <IconSvg name={IconName.Mail} width={30} height={30}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle style={$listItemTitle} title={t('mail')}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={() => {
            }}>
                <ListItem.Title><ListItemValue value={userProfile.email}/></ListItem.Title>
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem]}>
            <Icon type={IconType.Feather} name={'phone'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle style={$listItemTitle} title={t('phone')}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={() => {
            }}>
                <ListItem.Title><ListItemValue value={userProfile.phone}/></ListItem.Title>
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem]}
                  onPress={() => navigate(SCREENS.ForgotPassword, {isPreferences: true})}>
            <IconSvg name={IconName.HubPassword} width={30} height={30}/>
            <ListItem.Content>
                <ListItem.Title>
                    <ListItemTitle style={[$listItemTitle, $grayedOut]} title={t('changePassword')}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={() => {
            }}>
                <ListItem.Title><ListItemValue value={'******'}/></ListItem.Title>
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>

    </Screen>)
}
