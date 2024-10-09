import {Screen} from "../../components/Screen/Screen.tsx";
import {
    $grayedOut,
    $listItem,
    $screenWithPadding,
    $textSmallGray
} from "../../shared/styles.ts";
import {useStore} from "../../store/app.store.ts";
import {ListItem} from "@rneui/base";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing.ts";
import {fontSize, palette, spacing} from "../../theme";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {Alert, Clipboard, Linking, Share, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {ListItemValueButton} from "../../components/ListItem/ListItemValueButton.tsx";
import {SCREENS} from "../index.ts";
import {LANGUAGES} from "./Languages.tsx";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {AccessSettingsScreen} from "../UserDetails/AccessSettingsScreen/AccessSettingsScreen.tsx";
import {goBack, navigate} from "../../navigators";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import debounce from "../../utils/debounce.ts";
import {UserProfile} from "../../types/userProfile.tsx";

export const AccountScreen = () => {

    // const {getUs} =  useApiService();
    const {t} = useTranslation();
    const {uid, userProfile, userSettings, selectedHubId, updateUser} = useStore();
    const [userUID, setUserUID] = useState<string>();
    const [language, setLanguage] = useState<string>();
    const [phoneNumber, setPhoneNumber] = useState(userProfile?.phone || '');
    const [firstName, setFirstName] = useState(userProfile.firstName || '');
    const [lastName, setLastName] = useState(userProfile.lastName || '');
    const [isUnverified, setIsUnverified] = useState<boolean>(!userProfile.phoneVerified);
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

    const makeCall = () => {
        Linking.openURL(`tel:${phoneNumber}`)
            .catch(err => Alert.alert('Error', 'An error occurred while trying to make the call', err?.message));
    };

    const handleLanguagePress = () => navigate(SCREENS.Languages, {title: 'changeLanguage', isPreferences: true})
    const handlePasswordPress = () => navigate(SCREENS.ForgotPassword, {title: 'changePassword', isPreferences: true});

    const handlePhonePress = () => {
        const {phone, phoneVerified} = userProfile;
        if (phone && !phoneVerified) {
            const title = phone ? 'changePhoneNumber' : 'setPhoneNumber';
            navigate(SCREENS.VerificationCode, {phone, title});
        }
    }

    const handleEmailPress = () => {
    }

    const handleLongPress = async () => {
        if (!userUID) {
            const text = await Clipboard.getString();
        }
    };

    const handleLastNameChange = (value: string) => {
        setLastName(value);
        const updated = {lastName: value};
        const callUpdateUser = () => updateUser(uid, updated as UserProfile);
        debounce(callUpdateUser(), 500);
    }

    const handleFirstNameChange = async (value: string) => {
        setFirstName(value);
        const updated = {firstName: value};
        const callUpdateUser = () => updateUser(uid, updated as UserProfile)
        debounce(callUpdateUser(), 500);
    }

    const getLanguage = () => {
        const found = LANGUAGES.find(l => l.key === userProfile.language)?.title;
        setLanguage(found);
    }
    useEffect(() => {
        if (userProfile) {
            // goBack();
            getLanguage();
        }
    }, [userProfile]);

    return (<Screen style={$screenWithPadding}>


        {selectedHubId && <AccessSettingsScreen hubId={selectedHubId} code={'1233'}/>}
        {selectedHubId && <DividerGradient/>}

        <ListItem containerStyle={$listItem}>
            <Icon type={IconType.Feather} name={'hash'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'userUID'}/></ListItem.Title>
            </ListItem.Content>
            <ListItemValueButton style={{}} color={palette.orange} title={'shareUID'} iconName={'share-alt'}
                                 onPress={handleShareButton}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={$listItem} onPress={() => navigate(SCREENS.Languages, {isPreferences: true})}>
            <Icon type={IconType.Feather} name={'globe'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'language'}/></ListItem.Title>
            </ListItem.Content>
            <ListItem.Title><ListItemValue value={t(language)}/></ListItem.Title>
            {LANGUAGES[0].image}
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}/>
            <ListItemInput placeholder={'firstName'}
                           inputStyle={{width: 180}}
                           value={firstName} onChange={handleFirstNameChange}
                           title={'firstName'}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}/>
            <ListItemInput placeholder={'lastName'}
                           inputStyle={{width: 180}}
                           value={lastName} onChange={handleLastNameChange}
                           title={'lastName'}/>
        </ListItem>
        <DividerGradient/>


        <ListItem containerStyle={$listItem}>
            <IconSvg name={IconName.Mail} width={30} height={30}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={t('mail')}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={handleEmailPress}>
                <ListItem.Title>
                    <ListItemValue value={userProfile.email}/>
                </ListItem.Title>
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={$listItem}>
            <Icon type={IconType.Feather} name={'phone'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={t('phone')}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={handlePhonePress}>
                <ListItem.Title>
                    <ListItemValue style={styles.fontSmall} value={userProfile.phone}/>
                </ListItem.Title>
                {isUnverified && <Text style={styles.unverified}>( {t('unverified')} )</Text>}
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem]}>
            <IconSvg name={IconName.HubPassword} width={30} height={30}/>
            <ListItem.Content>
                <ListItem.Title>
                    <ListItemTitle style={[$grayedOut]} title={t('password')}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onPress={handlePasswordPress}>
                <ListItem.Title><ListItemValue value={'******'}/></ListItem.Title>
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>

    </Screen>)
}

const styles = StyleSheet.create({
    fontSmall: {fontSize: fontSize.mini},
    unverified: {padding: 0, ...$textSmallGray, bottom: 1},
})

