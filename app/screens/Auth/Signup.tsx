import React, {FC, useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {$buttonStyle, Button, ScreenX, TextInput} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {PhoneInput} from "../../components/TextInput/PhoneInput";
import {$bottomButton, $inputLabel, $screenWithPadding, $textError} from "../../shared/styles";
import {StyleSheet, View} from "react-native";
import {UploadAvatar} from "../../components/UploadAvatar";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useStore} from "../../store/app.store";
import useCamera from "../../hooks/useCamera";
import LinearGradient from "react-native-linear-gradient";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {Loader} from "../../components/Loader";
import formatPhoneNumberWithCountryCode from "../../utils/formatPhoneNumber";
import {ScrollView} from "react-native-gesture-handler";
import {$textInput, $textInputError} from "../../components/TextInput/styles.tsx";
import {InputError} from "../../components/Errors/InputError.tsx";
import {useTranslation} from "react-i18next";

interface SignupScreenProps {
}

interface FormData {
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
    firstName: string;
    lastName: string;
}

export const Signup: FC<SignupScreenProps> = () => {
    const {registerUser} = useStore((state) => state); // Assuming registerUser is available from the store.
    const {cameraShot, shotUri, openCamera} = useCamera({
        cameraType: "front",
        mediaType: "photo",
    });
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
        // Register form fields and set initial values if needed
        register("email", {
            required: t('messages.validation.emailIsRequired'),
            pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t('messages.validation.enterValidEmailAddress')
            },
        });

        register("password", {
            required: t('messages.validation.passwordIsRequired'),
            minLength: {
                value: 6,
                message: t('messages.validation.passwordMustBeAtLeast'),
            },
        });

        register("confirmPassword", {
            required: t('messages.validation.configPasswordIsRequired'),
            validate: (value) =>
                value === watch("password") || t('messages.validation.passwordDoesNotMatch'),
        });

        // Make phone optional, but if it's provided, validate the format
        register("phone", {
            // required: t('messages.validation.phoneNumberIsRequired'),
            pattern: {
                value: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
                message: t('messages.validation.enterValidPhoneNumber'),
            },
        });

        register("firstName", {
            // required: t('messages.validation.firstNameIsRequired')
        });

        register("lastName", {
            // required: t('messages.validation.lastNameIsRequired')
        });

        // Optionally set initial values for fields
        // setValue("email", "user@example.com"); // Example value for email
        // setValue("phone", "1234567890"); // Example value for phone
    }, [register, setValue, watch]);

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        try {
            const formattedPhone = formatPhoneNumberWithCountryCode(
                data.phone,
                "972"
            );
            const onSuccess = () => {
                navigate(SCREENS.VerificationEmail);
            }
            registerUser(
                data.email,
                formattedPhone,
                data.password,
                cameraShot,
                data.firstName,
                data.lastName,
                onSuccess
            );
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScreenX preset={"scroll"} style={styles.container}>
            <ScrollView style={[{paddingTop: isKeyboardOpen ? 0 : 10}, {flex: 1}]}>
                <LinearGradient
                    start={{x: 0, y: 2}}
                    end={{x: 0, y: 0}}
                    colors={["#595959", "rgba(255, 255, 255, 0)"]}
                    style={isKeyboardOpen ? {opacity: 0} : styles.gradient}
                >
                    {!isKeyboardOpen && <UploadAvatar uri={shotUri} onPress={openCamera}/>}
                </LinearGradient>
                <View style={$screenWithPadding}>
                    <EmailInput
                        error={errors.email?.message}
                        value={watch("email")} // Watch the value
                        setValue={(value) => setValue("email", value)} // Set value manually
                    />
                    <PasswordInput
                        placeholder={t('password')}
                        error={errors.password?.message}
                        value={watch("password")} // Watch the value
                        setValue={(value) => setValue("password", value)} // Set value manually
                    />
                    <PasswordInput
                        placeholder={t('confirmPassword')}
                        error={errors.confirmPassword?.message}
                        value={watch("confirmPassword")} // Watch the value
                        setValue={(value) => setValue("confirmPassword", value)} // Set value manually
                    />
                    <PhoneInput
                        error={errors.phone?.message}
                        value={watch("phone")} // Watch the value
                        setValue={(value) => setValue("phone", value)} // Set value manually
                    />
                    <TextInput
                        placeholder={t('firstName')}
                        style={errors.firstName?.message ? $textInputError : $textInput}
                        error={errors.firstName?.message}
                        value={watch("firstName")} // Watch the value
                        onChangeText={(value) => setValue("firstName", value)} // Set value manually
                    />
                    <View style={$inputLabel}>
                        <InputError text={errors.firstName?.message}/>
                    </View>
                    <View style={{paddingBottom: 80}}>
                        <TextInput
                            placeholder={t('lastName')}
                            style={errors.lastName?.message ? $textInputError : $textInput}
                            error={errors.lastName?.message}
                            value={watch("lastName")} // Watch the value
                            onChangeText={(value) => setValue("lastName", value)} // Set value manually
                        />
                        <View style={$inputLabel}>
                            <InputError text={errors.lastName?.message}/>
                        </View>
                    </View>
                    {isLoading && <Loader/>}
                    <View style={[isKeyboardOpen ? {paddingBottom: 40} : $bottomButton]}>
                        <Button
                            disabled={isLoading}
                            style={$buttonStyle}
                            title={"Sign Up"}
                            onPress={handleSubmit(onSubmit)} // handleSubmit from react-hook-form
                        />
                    </View>
                </View>
            </ScrollView>
        </ScreenX>
    );
};

const styles = StyleSheet.create({
    container: {flex: 1},
    gradient: {
        zIndex: 1,
        width: "100%",
        height: 130,
        alignContent: "center",
        justifyContent: "center",
    },
});
