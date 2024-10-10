import {
    $bottomButton, $flex1,
    $screenWithPadding, $textCenter, $textSmallGray,
    $textSmallWhite,
    alignSelfCenter$
} from "../../shared/styles.ts";
import {goBack, navigate} from "../../navigators";
import {SCREENS} from "../index.ts";
import React, {useEffect, useState} from "react";
import {useStore} from "../../store/app.store.ts";
import {$buttonStyle, Button, ScreenX, TextInput} from "../../components";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {PhoneInput} from "../../components/TextInput/PhoneInput.tsx";
import {Loader} from "../../components/Loader.tsx";
import useKeyboardListener from "../../hooks/useKeyboardListener.tsx";
import {useTranslation} from "react-i18next";
import {useForm} from "react-hook-form";
import formatPhoneNumberWithCountryCode from "../../utils/formatPhoneNumber.ts";
import {fontSize, spacing} from "../../theme";
import {ImageSvg} from "../../assets";
import {ScrollView} from "react-native-gesture-handler";

interface FormData {
    phone: string;
}

export const PhoneAccountScreen = ({route}) => {

    const {updateUser, userProfile, uid} = useStore((state) => state); // Assuming registerUser is available from the store.
    const {isKeyboardOpen} = useKeyboardListener();
    const {t} = useTranslation();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: {errors, isValid},
    } = useForm<FormData>();

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        register("phone", {
            required: t('messages.validation.phoneNumberIsRequired'),
            pattern: {
                value: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
                message: t('messages.validation.enterValidPhoneNumber'),
            },
        });
        if (userProfile?.phone) {
            setValue("phone", userProfile.phone);  // Set the initial value
        }
    }, [register, setValue, watch]);

    const showAlreadyVerified = (phone: string) => {
        Alert.alert(phone, t('phoneNumberAlreadyVerified'),
            [{
                text: t('ok'), onPress: () => {
                }
            }
            ], {cancelable: false});
    }
    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        try {
            const formattedPhone = formatPhoneNumberWithCountryCode(data.phone, "972");
            if (formattedPhone === userProfile.phone && userProfile.phoneVerified) {
                showAlreadyVerified(userProfile.phone);
                return;
            }
            const onSuccess = () => {
                navigate(SCREENS.VerificationCode, {formattedPhone, isPreferences: true});
            }
            updateUser(uid, {...userProfile, phone: formattedPhone}, onSuccess)
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (<ScreenX preset={"scroll"} style={$screenWithPadding}>
            <ScrollView>
                <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
                    <ImageSvg.PhoneVerify/>
                </View>
                <Text style={[$subTitle, {paddingTop: spacing.xxs}]}>{t('pleaseEnterPhoneNumber')}</Text>
                <View style={[$screenWithPadding]}>
                    <PhoneInput
                        style={{fontSize: fontSize.normal}}
                        error={errors.phone?.message}
                        value={watch("phone")}
                        setValue={(value) => setValue("phone", value)}
                    />
                    {userProfile?.phoneVerified && <Text style={$textSmallGray}>( {t('verified')} )</Text>}
                </View>
                {isLoading && <Loader/>}
            </ScrollView>
            <View style={isKeyboardOpen ? {paddingTop: spacing.lg} : $bottomButton}>
                <Button
                    disabled={isLoading}
                    style={[$buttonStyle]}
                    title={'submit'}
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
