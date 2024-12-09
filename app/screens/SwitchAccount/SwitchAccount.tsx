import {ScreenModal} from "../../components/Screen/ScreenModal.tsx";
import {
    $screenPadding,
    $text, $textBold, $textCenter,
    $textSemiBold,
    $textSmallGray,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles.ts";
import {Text, TouchableOpacity, View} from "react-native";
import {goBack} from "../../navigators";
import React, {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useStore} from "../../store/app.store.ts";
import {Avatar} from "../../components/Avatar/Avatar.tsx";
import {avatar$} from "../Devices/Instructions/PressTamber/PressTamperScreen.tsx";
import {spacing} from "../../theme";
import {Divider} from "../../components/Divider.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {StatusSpinningCircle} from "../../components/Avatar/StatusSpinningCircle.tsx";
import {ScrollView} from "react-native-gesture-handler";
import {useTranslation} from "react-i18next";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {useLogin} from "../../hooks/useLogin.tsx";

export const SwitchAccountModal = () => {

    // goBack();
    const {email, password, logout} = useStore();
    const [accounts, setAccounts] = useState({});
    const {onLogin, setEmail, setPassword} = useLogin();
    const {t} = useTranslation();
    // Fetch saved users from AsyncStorage
    useEffect(() => {
        fetchAllUsers();
    }, []);

    const fetchAllUsers = async () => {
        try {
            const accounts = await AsyncStorage.getItem('accounts');
            const parsed = accounts ? JSON.parse(accounts) : {};
            setAccounts(parsed);
        } catch (error) {
        }
    };

    const handleSwitchAccount = (email: any) => {
        setEmail(email);
        setPassword(accounts[email]);
        logout();
        onLogin();
    }

    // Iterate and display all users
    const renderUsers = () => {
        return Object.keys(accounts).map((account) => (
            <TouchableOpacity key={account} onPress={() => handleSwitchAccount(account)}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    opacity: account === email ? 1 : 0.1
                }}>
                    <Avatar style={{marginVertical: spacing.sm}} disableUpload={true}/>
                    <View style={{
                        margin: spacing.md,
                        padding: spacing.xs,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                        <Text style={$textSmallWhite}>{account}</Text>
                    </View>
                    <SwitchRow labelText={account} isEnabled={account === email} onValueChange={() => {
                    }}/>
                </View>
                <DividerGradient/>
            </TouchableOpacity>
        ));
    };

    // goBack();
    return (<ScreenModal style={$screenPadding}>
        <Text style={[$text, $textWhite, $textCenter, $textBold, {
            paddingTop: spacing.md,
            paddingBottom: spacing.xxs,
        }]}>{t('accounts')}</Text>
        <DividerGradient/>
        <ScrollView style={{paddingVertical: spacing.xs}}>
            {Object.keys(accounts).length > 0 ? (
                renderUsers()
            ) : (
                <Text>No user accounts</Text>
            )}
        </ScrollView>
    </ScreenModal>)
}
