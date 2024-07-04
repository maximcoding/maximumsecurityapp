import React, {FC, useEffect, useState} from "react"
import {SCREENS} from "../../index";
import {HubStackScreenProps, HubStackScreenList} from "../../../navigators";
import {Button, TextInput} from "../../../components";
import {useTranslation} from "react-i18next";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {fontFamily, fontSize, palette} from "../../../theme";
import {spacing} from "../../../theme";
import {useStore} from "../../../store/app.store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {createExpirationTime} from "../../../utils/expirationTime";
import {HubUnit} from "../../../store/devices.store";
import {UserRole} from "../../../types";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {ValidationMessage} from "../../../types/error";
import {Loader} from "../../../components/Loader";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {Picker} from "@react-native-picker/picker";
import {$borderRadius, $listItem, $textGray, $textSmallGray, $textSmallWhite, $textWhite} from "../../../shared/styles";
import {DividerGradient} from "../../../components/DividerGradient";
import {useApiService} from "../../../services/api.service";

export interface ScanHubQRRouteParams {
    code?: string;
}

interface ScanHubQRRoute extends RouteProp<HubStackScreenList, SCREENS.AddHubScanQR> {
    params?: ScanHubQRRouteParams | any
}

interface ScanHubQRScreenProps extends HubStackScreenProps<SCREENS.AddHubScanQR> {
    navigation: NativeStackNavigationProp<HubStackScreenList, SCREENS.AddHubScanQR>,
    route: ScanHubQRRoute;
    onSuccess: (hubDeviceId: string, hubName: string) => void;
}

export const ScanHubQR: FC<ScanHubQRScreenProps> = ({onSuccess}: ScanHubQRScreenProps) => {

    const {t} = useTranslation();
    const {setIsKeyboardOpen, isKeyboardOpen} = useKeyboardListener();
    const {registerHubDevice, checkHubDeviceExist, uid} = useStore();
    const hubIdRegex = /^\d{15}/;
    const [hubName, setHubName] = useState<string>('');
    const [code, setCode] = useState<string>('');
    const [hubId, setHubId] = useState<string>('');
    const [isEditable] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isValid, setIsValid] = useState(true);
    const [error, setError] = useState<ValidationMessage | string>();
    const [userRole, setUserRole] = useState(UserRole.Owner);
    const [passcodeValid, setPasscodeValid] = useState(false);
    const [hubIdValid, setHubIdValid] = useState(false);
    const {addUserToHub, getUserFromHub, getUserFromUsers} = useApiService();
    const MAX_LENGTH = 4

    const handleHubNameChange = (value: string) => {
        setHubName(value);
    }

    const handlePasscodeChange = (value: string) => {
        const val = value?.trim();
        setCode(val);
        setPasscodeValid(val?.length === MAX_LENGTH);
    }

    const handleIdChange = (value: string) => {
        setIsValid(true); //TODO add in production hubIdRegex.test(value)
        const val = value?.trim();
        setHubId(val);
        setHubIdValid(val?.length === 15);
    }

    const onCancelPress = () => {
        setHubId('');
        setCode('');
        setHubName('');
    }

    onNavigationLeave(() => {
        onCancelPress();
    });

    const onScan = (value?: string) => {
        setTimeout(() => {
            handleIdChange(value?.slice(0, 15));
        }, 200);
    }

    const handleOnPressContinue = async () => {
        setIsLoading(true);
        if (!isValid) {
            setError(t(ValidationMessage.InvalidSerialNumber))
            setIsLoading(false);
            return;
        }
        setIsKeyboardOpen(false);
        const deviceId = hubId;
        let exist = await checkHubDeviceExist(deviceId);
        if (exist) {
            setError(t(ValidationMessage.DeviceAlreadyExist));
            setIsLoading(false);
            return;
        }
        const userHub: HubUnit = {
            code: parseInt(code),
            expirationTime: createExpirationTime(),
            role: userRole,
        }
        const deviceName = hubName;
        try {
            setIsLoading(true);
            const res = await registerHubDevice(deviceId, userHub, hubName, uid, () => onSuccess(deviceId, deviceName))
        } catch (e) {
            Alert.alert(t(e.code), e.message);
            setError(t(e.code));
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getUserFromUsers(uid).then(res => {
        }).catch(err => console.log('getUserFromUsers', err));
    }, []);


    return (
        <ScanScreen headerTitle={'pleaseAddYourHub'}
                    showScanner={!isKeyboardOpen}
                    isHub={true}
                    onScan={value => onScan(value)}>
            <View style={$inputs}>
                {/*<ListItem containerStyle={$roleField} topDivider={true}>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle*/}
                {/*            style={$textSmallWhite}*/}
                {/*            title={t('selectYourRole')}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*    <Picker*/}
                {/*        style={$picker}*/}
                {/*        selectedValue={userRole}*/}
                {/*        onValueChange={(itemValue, itemIndex) => setUserRole(itemValue)}>*/}
                {/*        <Picker.Item label={t(UserRole.Owner)} value={UserRole.Owner}/>*/}
                {/*        <Picker.Item label={t(UserRole.Operator)} value={UserRole.Operator}/>*/}
                {/*    </Picker>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}
                <TextInput
                    clearButtonMode={"always"}
                    letterSpacing={1}
                    autoCorrect={false}
                    editable={isEditable}
                    style={$input}
                    selectTextOnFocus={false}
                    value={hubName}
                    placeholderTextColor={palette.white}
                    placeholder={'enterHubName'}
                    onChange={handleHubNameChange}/>
                <TextInput
                    clearButtonMode={"always"}
                    letterSpacing={1}
                    keyboardType={'numeric'}
                    style={$input}
                    autoCorrect={false}
                    editable={isEditable}
                    selectTextOnFocus={false}
                    placeholderTextColor={palette.white}
                    value={code}
                    maxLength={MAX_LENGTH}
                    placeholder={'enterPasscode'}
                    onChange={handlePasscodeChange}/>
                <TextInput
                    clearButtonMode={"always"}
                    letterSpacing={1}
                    keyboardType={'numeric'}
                    autoCorrect={false}
                    editable={isEditable}
                    style={$input}
                    maxLength={15}
                    selectTextOnFocus={false}
                    value={hubId}
                    placeholderTextColor={palette.white}
                    placeholder={'enterID'}
                    onChange={handleIdChange}/>
                <Text style={$error}>{error}</Text>
            </View>
            <View style={$scanButtons}>
                <Button disabled={isLoading || !passcodeValid || !hubIdValid}
                        onPress={handleOnPressContinue} title={'continue'}/>
            </View>
            {isLoading && <Loader/>}
        </ScanScreen>
    )
}

const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    width: 150,
    borderRadius: $borderRadius
};

const $roleField: TextStyle = {
    ...$listItem,
    borderTopWidth: 0,
    height: 60,
    width: 340,
    right: 10,
    backgroundColor: palette.transparent
}

const $input: TextStyle = {
    color: palette.white
};

const $scanButtons: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 20
}

const $inputs: ViewStyle = {
    justifyContent: "center",
    marginHorizontal: spacing.md,
}

const $error: TextStyle = {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'center',
    minHeight: 45,
    color: palette.orange,
}

