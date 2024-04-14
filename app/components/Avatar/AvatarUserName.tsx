import {Avatar} from "./Avatar";
import {StyleSheet, Text, TextStyle, View} from "react-native";
import React from "react";
import {fontSize, palette, spacing} from "../../theme";
import {useStore} from "../../store/app.store";
import {useTranslation} from "react-i18next";

export type UserNameProps = {
    style?: TextStyle;
    showWelcome?: boolean;
}


export const AvatarUserName = () => {

    return (<View style={styles.leftContent}>
        <Avatar showCircle={true}
                placeholderWidth={74}
                placeholderHeight={74}
                placeholderTop={-12}/>
        <UserName showWelcome={true}/>
    </View>)
}

export const UserName = (props: UserNameProps) => {

    const {t} = useTranslation();
    const {email, name} = useStore(state => state.userProfile);

    return (<View style={styles.text}>
        {props?.showWelcome && <Text style={styles.welcomeTxt}>{t('welcome')}</Text>}
        <Text style={[styles.name, props.style]}>{name || email}</Text>
    </View>)
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    leftContent: {
        paddingLeft: spacing.sm,
        paddingTop: 10,
        paddingBottom: 10,
        paddingRight: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        flexDirection: 'column',
        paddingLeft: spacing.sm
    },
    welcomeTxt: {
        color: palette.white,
        fontSize: fontSize.mini
    },
    name: {
        color: palette.white,
        fontSize: fontSize.small
    }
})
