import {
    $bottomButton, $flex1,
    $screenWithPadding, $textCenter, $textSmallGray, $textSmallGreen,
    $textSmallWhite,
    alignSelfCenter$
} from "../../shared/styles.ts";
import {goBack, navigate} from "../../navigators";
import {SCREENS} from "../index.ts";
import React, {useEffect, useState} from "react";
import {useStore} from "../../store/app.store.ts";
import {$buttonStyle, Button, IconSvg, ScreenX} from "../../components";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {PhoneInput} from "../../components/TextInput/PhoneInput.tsx";
import {Loader} from "../../components/Loader.tsx";
import useKeyboardListener from "../../hooks/useKeyboardListener.tsx";
import {useTranslation} from "react-i18next";
import {useForm} from "react-hook-form";
import formatPhoneNumberWithCountryCode from "../../utils/formatPhoneNumber.ts";
import {fontSize, palette, spacing} from "../../theme";
import {IconName, ImageSvg} from "../../assets";
import {ScrollView} from "react-native-gesture-handler";
import {IconSize} from "../../theme/sizing.ts";
import Icon, {IconType} from "react-native-dynamic-vector-icons";

interface FormData {
    phone: string;
}

export const UpdatePhoneNumber = ({route}) => {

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
                <Text style={[$subTitle, {paddingTop: spacing.xl}]}>{t('pleaseEnterPhoneNumber')}</Text>
                {/*<View style={[alignSelfCenter$]}>*/}
                {/*    <ImageSvg.PhoneVerify stroke={palette.green2}/>*/}
                {/*</View>*/}
                <View style={[alignSelfCenter$, {paddingVertical: spacing.xxl}]}>
                    <Icon type={IconType.Feather} name={'phone-call'} size={100} color={palette.green2}/>
                </View>
                <View style={{alignSelf: 'center'}}>
                    <PhoneInput
                        style={{fontSize: fontSize.normal}}
                        error={errors.phone?.message}
                        value={watch("phone")}
                        setValue={(value) => setValue("phone", value)}
                    />
                    {userProfile?.phoneVerified &&
                        <Text adjustsFontSizeToFit={true}
                              style={{
                                  width: 300,
                                  alignSelf: 'center',
                                  ...$textSmallGreen,
                                  fontSize: fontSize.mini,
                              }}>{t('thisPhoneNumberIsVerified')}</Text>}
                </View>
                {isLoading && <Loader/>}
            </ScrollView>
            <View style={isKeyboardOpen ? {paddingVertical: spacing.lg} : $bottomButton}>
                <Button
                    disabled={isLoading}
                    style={[$buttonStyle]}
                    title={'continue'}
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
