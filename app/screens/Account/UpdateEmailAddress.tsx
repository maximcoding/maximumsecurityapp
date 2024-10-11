import {
    $bottomButton,
    $screenWithPadding, $textCenter,
    $textSmallWhite,
    alignSelfCenter$
} from "../../shared/styles.ts";
import {goBack} from "../../navigators";
import React, {useEffect, useState} from "react";
import {useStore} from "../../store/app.store.ts";
import {$buttonStyle, Button, ScreenX} from "../../components";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {Loader} from "../../components/Loader.tsx";
import useKeyboardListener from "../../hooks/useKeyboardListener.tsx";
import {useTranslation} from "react-i18next";
import {useForm} from "react-hook-form";
import {palette, spacing} from "../../theme";
import {ImageSvg} from "../../assets";
import {ScrollView} from "react-native-gesture-handler";
import {EmailInput} from "../../components/TextInput/EmailInput.tsx";
import {auth} from "../../../firebase.config";
import {PasswordInput} from "../../components/TextInput/PasswordInput.tsx";
import {UserProfile} from "../../types/userProfile.tsx";

interface FormData {
    currentPassword: string;
    newEmail: string;
}

export const UpdateEmailAddress = ({route}) => {

    const {updateUser, uid} = useStore((state) => state); // Assuming registerUser is available from the store.
    const {isKeyboardOpen} = useKeyboardListener();
    const {t} = useTranslation();
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: {errors},
    } = useForm<FormData>();

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {

        register("currentPassword", {
            required: t('messages.validation.passwordIsRequired'),
            minLength: {
                value: 6,
                message: t('messages.validation.passwordMustBeAtLeast'),
            },
        });

        register("newEmail", {
            required: t('messages.validation.emailIsRequired'),
            pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t('messages.validation.enterValidEmailAddress')
            },
        });

    }, [register, setValue, watch]);

    const showSuccess = () => {
        Alert.alert('Success', t('messages.verification.emailSent'), [{
            text: t('ok'),
            onPress: () => goBack()
        }]);
    }

    const reauthenticateUser = async (password: string) => {
        const user = auth().currentUser;
        const credential = auth.EmailAuthProvider.credential(user.email, password);
        try {
            await user.reauthenticateWithCredential(credential);
            return true;
        } catch (error) {
            console.error('Error in reauthentication:', error.message);
            Alert.alert('Error', t('"messages.error.authFailed'));
            throw error;
        }
    };

    const updateEmail = async (data: FormData) => {
        const user = auth().currentUser;
        if (!data.newEmail) {
            Alert.alert('Error', 'Please enter a new email address');
            return;
        }
        try {
            const reauthenticated = await reauthenticateUser(data.currentPassword);

            if (reauthenticated) {
                await user.updateEmail(data.newEmail);

                // Send a verification email to the new address
                await user.sendEmailVerification();
                updateUser(uid, {email: data.newEmail, emailVerified: false} as UserProfile, showSuccess);
            }
        } catch (error) {
            console.error('Failed to update email:', error.message);
            Alert.alert('Error', error.message);
        }
    };

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        try {
            await updateEmail(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (<ScreenX preset={"scroll"} style={$screenWithPadding}>
            <ScrollView>
                <Text style={[$subTitle, {paddingTop: spacing.xl}]}>{t('provideEmailAddress')}</Text>
                <View style={alignSelfCenter$}>
                    <ImageSvg.Mail height={200} width={100} stroke={palette.green}/>
                </View>
                <View style={$screenWithPadding}>
                    <PasswordInput
                        placeholder={t('currentPassword')}
                        error={errors.currentPassword?.message}
                        value={watch("currentPassword")}
                        setValue={(value) => setValue("currentPassword", value)}
                    />
                    <EmailInput
                        placeholder={t('newEmail')}
                        error={errors.newEmail?.message}
                        value={watch("newEmail")}
                        setValue={(value) => setValue("newEmail", value)}/>
                </View>
                {isLoading && <Loader/>}
            </ScrollView>
            <View style={isKeyboardOpen ? {paddingVertical: spacing.lg} : $bottomButton}>
                <Button
                    disabled={isLoading}
                    style={$buttonStyle}
                    title={'update'}
                    onPress={handleSubmit(onSubmit)}
                />
            </View>
        </ScreenX>
    )
}


const $subTitle: TextStyle[] = [$textSmallWhite, $textCenter, {
    alignSelf: 'center',
    width: 250,
    paddingBottom: 20,
    letterSpacing: 0.5,
}];
const $phone: ViewStyle = {
    alignItems: 'center',
};
