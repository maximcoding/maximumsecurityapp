import {
    $bottomButton,
    $screenWithPadding, $textCenter,
    $textSmallWhite,
    alignSelfCenter$
} from "../../shared/styles.ts";
import {goBack} from "../../navigators";
import React, {useEffect, useState} from "react";
import {$buttonStyle, Button, IconSvg, ScreenX} from "../../components";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {Loader} from "../../components/Loader.tsx";
import useKeyboardListener from "../../hooks/useKeyboardListener.tsx";
import {useTranslation} from "react-i18next";
import {useForm} from "react-hook-form";
import {palette, spacing} from "../../theme";
import {ScrollView} from "react-native-gesture-handler";
import {auth} from "../../../firebase.config";
import {PasswordInput} from "../../components/TextInput/PasswordInput.tsx";
import Icon, {IconType} from "react-native-dynamic-vector-icons";

interface FormData {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
}

export const ChangePassword = ({route}) => {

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

        register("newPassword", {
            required: t('messages.validation.passwordIsRequired'),
            minLength: {
                value: 6,
                message: t('messages.validation.passwordMustBeAtLeast'),
            },
        });
        register("confirmNewPassword", {
            required: t('messages.validation.configPasswordIsRequired'),
            validate: (value) =>
                value === watch("newPassword") || t('messages.validation.passwordDoesNotMatch'),
        });
    }, [register, setValue, watch]);

    const showSuccess = () => {
        Alert.alert('Success', t('messages.info.passwordChangedSuccess'),
            [{
                text: t('ok'),
                onPress: () => goBack()
            }
            ]);
    }

    const reauthenticateUser = async (currentPassword: string) => {
        const user = auth().currentUser;
        const credential = auth.EmailAuthProvider.credential(user.email, currentPassword);
        try {
            await user.reauthenticateWithCredential(credential);
            console.log('User re-authenticated');
        } catch (error) {
            console.log('Re-authentication failed', error.message);
            Alert.alert(t('error'), t('messages.error.authFailed'));
            throw error;
        }
    };

    const updatePassword = async (data: FormData) => {
        if (!data.currentPassword) {
            Alert.alert(t('error'), t('messages.validation.passwordIsRequired'));
            return;
        }
        try {
            await reauthenticateUser(data.currentPassword);
            const user = auth().currentUser;
            await user.updatePassword(data.newPassword);
            showSuccess();
        } catch (error) {
            Alert.alert(t('error'), error.message);
        }
    };
    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        try {
            await updatePassword(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (<ScreenX preset={"scroll"} style={$screenWithPadding}>
            <ScrollView>
                <Text style={[$subTitle, {paddingTop: spacing.xl}]}>{t('provideCurrentPassword')}</Text>
                <View style={[alignSelfCenter$, {paddingVertical: spacing.xxl}]}>
                    <Icon type={IconType.Feather} name={'lock'} size={100} color={palette.green2}/>
                </View>
                <View style={$screenWithPadding}>
                    <PasswordInput
                        placeholder={t('currentPassword')}
                        error={errors.currentPassword?.message}
                        value={watch("currentPassword")}
                        setValue={(value) => setValue("currentPassword", value)}
                    />
                    <PasswordInput
                        placeholder={t('newPassword')}
                        error={errors.newPassword?.message}
                        value={watch("newPassword")}
                        setValue={(value) => setValue("newPassword", value)}
                    />
                    <PasswordInput
                        placeholder={t('confirmNewPassword')}
                        error={errors.confirmNewPassword?.message}
                        value={watch("confirmNewPassword")}
                        setValue={(value) => setValue("confirmNewPassword", value)}
                    />
                </View>
                {isLoading && <Loader/>}
            </ScrollView>
            <View style={isKeyboardOpen ? {paddingVertical: spacing.lg} : $bottomButton}>
                <Button
                    disabled={isLoading}
                    style={[$buttonStyle]}
                    title={'change'}
                    onPress={handleSubmit(onSubmit)} // handleSubmit from react-hook-form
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
