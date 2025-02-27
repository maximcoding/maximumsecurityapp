import {StyleSheet, Text} from 'react-native';
import React, {FC} from "react";
import {Screen} from "../../../components/Screen/Screen";
import {UserRole} from "../../../types";
import {useTranslation} from "react-i18next";
import {palette} from "../../../theme";
import {$borderRadius, $screenWithPadding, $titleStyle} from "../../../shared/styles";
import {RNAlert} from "../../../components/RNAlert";
import {spacing} from "../../../theme";
import {RouteProp} from "@react-navigation/native";
import {HubStackScreenList, HubStackScreenProps} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {useUserAcl} from "../../../hooks/useUserAcl.tsx";
import {DividerGradient} from "../../../components/DividerGradient.tsx";


export interface SelectRoleScreenParams {
    hubId: string;
    role: UserRole;
}

interface SelectRoleScreenRoute extends RouteProp<HubStackScreenList, any> {
    params: SelectRoleScreenParams | any
}

interface SelectRoleScreenProps extends HubStackScreenProps<any> {
    navigation: NativeStackNavigationProp<HubStackScreenList, any>,
    route: SelectRoleScreenRoute;
}

export const SelectRoleScreen: FC<SelectRoleScreenProps> = ({navigation, route}: SelectRoleScreenProps) => {

    const {t} = useTranslation();
    const {updateAccess, code, expirationTime} = useUserAcl();
    const {hubId, role} = route.params;

    const onButtonPress = (newRole: UserRole) => {
        const onCancel = () => {
        };
        const onOk = async () => {
            await updateAccess(hubId, {code, expirationTime, role: newRole});
            navigation.goBack();
        }
        RNAlert(role, '', onCancel, onOk);
    }

    return (
        <Screen style={$screenWithPadding}>
            <DividerGradient/>
            {role && <Text style={styles.selectedRole}>{t(role)}</Text>}
            <DividerGradient/>
            {/*<View style={styles.modal}>*/}
            {/*    <PageTitle title={t(role ? 'switchTo' : 'selectRole')}*/}
            {/*               style={{marginTop: spacing.lg, marginBottom: spacing.xs}}/>*/}
            {/*    <TouchableOpacity*/}
            {/*        style={{*/}
            {/*            borderColor: palette.gray4,*/}
            {/*            borderWidth: 1,*/}
            {/*            paddingVertical: spacing.xs,*/}
            {/*            borderRadius: $borderRadius,*/}
            {/*        }}*/}
            {/*        onPress={() => onButtonPress(role === UserRole.Technician ? UserRole.Owner : UserRole.Technician)}>*/}
            {/*        <Text style={[$textBold, $textWhite, $textCenter, $textSemiBold]}>{t(role === UserRole.Technician ? UserRole.Owner : UserRole.Technician)}*/}
            {/*        </Text>*/}
            {/*    </TouchableOpacity>*/}
            {/*</View>*/}
        </Screen>
    );
};


const styles = StyleSheet.create({
    modal: {
        paddingTop: spacing.md,
        borderColor: palette.gray2,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    selectedRole: {
        ...$titleStyle,
        padding: spacing.md,
        textAlign: 'center'
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
    modalView: {
        backgroundColor: 'white',
        borderRadius: $borderRadius,
        alignItems: 'center',
        shadowColor: palette.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    white: {
        borderRadius: $borderRadius,
        padding: spacing.md,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
});
