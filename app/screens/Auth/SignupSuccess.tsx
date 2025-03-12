import React from "react";
import { useTranslation } from "react-i18next";
import { Button, ScreenX } from "../../components";
import { Image, Text, View, StyleSheet } from "react-native";

import { ImagePng } from "../../assets";
import { Avatar } from "../../components/Avatar/Avatar";
import { spacing } from "../../theme";
import { responsiveSize } from "../../utils/responsive";
import { navigate } from "../../navigators";
import { NAVIGATIONS } from "../index";
import { useIsFirstTimeOpen } from "../../hooks/useIsFirstTimeOpen.tsx";
import {useStore} from "../../store/app.store.ts";

export const SignupSuccess = () => {
    const userProfile = useStore(state => state.userProfile);
    const hubs = useStore(state => state.hubs);
    const { isFirstTimeOpen, handleOnBoardingDone } = useIsFirstTimeOpen();
    const { t } = useTranslation();

    const onContinuePress = async () => {
        if (hubs.length === 0 || isFirstTimeOpen) {
            navigate(NAVIGATIONS.OnBoarding);
        } else {
            await handleOnBoardingDone();
        }
    };

    const getWelcomeText = () => {
        const welcome = t('welcome');
        return userProfile?.firstName?.trim()
            ? `${welcome} ${userProfile.firstName}`
            : welcome;
    };

    return (
        <ScreenX preset="auto" style={styles.screen}>
            <View style={styles.container}>
                <Text style={styles.welcomeText}>{getWelcomeText()}</Text>
                <ConfettiDecorations />
                <Text style={styles.experienceText}>{t('nowYouCanExperience')}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <Button onPress={onContinuePress} title={t('continue')} />
            </View>
        </ScreenX>
    );
};

// **Encapsulated Confetti Decorations as a separate component**
const ConfettiDecorations = () => (
    <View style={styles.avatarContainer}>
        <View style={styles.leftDecoration}>
            <Image source={ImagePng.ConfetyCub1} style={styles.cubLeft} />
            <Image source={ImagePng.Confety} style={styles.confettiLeftUp} />
            <Image source={ImagePng.Confety2} style={styles.confettiLeftDown} />
        </View>

        <Avatar style={styles.avatar} placeholderHeight={104} placeholderWidth={104} />

        <View style={styles.rightDecoration}>
            <Image source={ImagePng.ConfetyCub2} style={styles.cubRight} />
            <Image source={ImagePng.Confety3} style={styles.confettiRight} />
        </View>
    </View>
);

// **Stylesheet for better performance & readability**
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        padding: spacing.lg,
    },
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    welcomeText: {
        textAlign: "center",
        color: "white",
        fontSize: 16,
        letterSpacing: 0.2,
    },
    experienceText: {
        textAlign: "center",
        color: "white",
        width: 220,
        paddingTop: 50,
        letterSpacing: 0.1,
        paddingVertical: spacing.xl,
    },
    buttonContainer: {
        marginBottom: spacing.lg,
    },
    avatarContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    leftDecoration: {
        alignItems: "center",
        width: 100,
    },
    rightDecoration: {
        justifyContent: "center",
        width: 100,
    },
    avatar: {
        height: 90,
        width: 90,
    },
    confettiLeftUp: {
        height: responsiveSize(20),
        width: responsiveSize(30),
    },
    confettiLeftDown: {
        top: 10,
        height: responsiveSize(20),
        width: responsiveSize(30),
    },
    cubLeft: {
        top: 20,
        height: responsiveSize(40),
        width: responsiveSize(40),
    },
    confettiRight: {
        left: 20,
        height: responsiveSize(20),
        width: responsiveSize(30),
    },
    cubRight: {
        top: 20,
        height: responsiveSize(60),
        width: responsiveSize(60),
    },
});

export default SignupSuccess;
