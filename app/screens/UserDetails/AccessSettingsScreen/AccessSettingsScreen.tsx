import {ListItem} from "@rneui/base";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {fontSize, palette, spacing} from "../../../theme";
import {$accordionListItemIcon, $listItem, $listItemValue, $textSmallGray,} from "../../../shared/styles";
import {IconSize} from "../../../theme/sizing";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {Text, TouchableOpacity} from "react-native";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";
import DatePicker from "react-native-date-picker";
import {minimumDate} from "../../../utils/minimumDate";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useStore} from "../../../store/app.store";
import {createExpirationTime} from "../../../utils/expirationTime";
import {useUserAcl} from "../../../hooks/useUserAcl.tsx";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon.tsx";
import {DividerGradient} from "../../../components/DividerGradient.tsx";
import {UserRole} from "../../../types";
import {UsersPinCode} from "../UsersPinCode.tsx";
import {isRTL} from "../../../i18n";
import {ListItemSubtitle} from "../../../components/ListItem/ListItemSubTitle.tsx";
import {$buttonTextStyle} from "../../../components";
import {useHubName} from "../../../hooks/useHubName.tsx";

export interface AccessSettingsProps {
    hubId: string;
    code: string;
}

export const AccessSettingsScreen = ({hubId}: AccessSettingsProps) => {

    const {t} = useTranslation();
    const {code, expirationTime, role, updateAccess} = useUserAcl();
    const {selectedHubId, uid} = useStore();
    const {hubName} = useHubName();

    const [expanded, setExpanded] = useState(false);
    const [openDatePicker, setOpenDatePicker] = useState(false);
    const [displayTime, setDisplayTime] = useState('');
    const [readonly, setReadonly] = useState(role === UserRole.Operator);

    const handleExpirationTimePress = async () => {
        await updateAccess(selectedHubId, {code, expirationTime, role});
        setOpenDatePicker(true);
    }
    const handlePinCodePress = () => {
        // const mode = PicCodeMode.update;
        // const pinCodeParams: PinCodeScreenParams = {hubId, mode, code};
        // navigate(SCREENS.PinCode, pinCodeParams);
    }


    const handleRoleOnPress = () => {
        // navigate(HUB_SETTINGS_NAVIGATIONS.SelectRole, {hubId: selectedHubId, role: role});
    }

    const handleConfirmDate = async (date: Date) => {
        const expirationTime = createExpirationTime(date);
        setOpenDatePicker(false);
        // TODO toast
    };

    const handleCancelDate = () => {
        setOpenDatePicker(false)
    };


    useEffect(() => {
        if (expirationTime) {
            setOpenDatePicker(false);
            setDisplayTime(new Date(expirationTime).toLocaleString());
        }
    }, [expirationTime]);


    return (<>
            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={
                    <>
                        <SimpleLineIcon style={isRTL ? {paddingLeft: spacing.md} : $accordionListItemIcon}
                                        name={'shield'} color={palette.green}
                                        size={IconSize.ListItem}/>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'accessSettings'}/></ListItem.Title>
                            <Text adjustsFontSizeToFit={true} numberOfLines={1}
                                  style={[{
                                      position: 'absolute',
                                      right: 1,
                                      ...$textSmallGray
                                  }]}>
                                {hubName}</Text>
                        </ListItem.Content>
                    </>
                }
                isExpanded={expanded}
                onPress={() => setExpanded(!expanded)}>

                <ListItem containerStyle={$listItem} topDivider={false}>
                    <SimpleLineIcon name={'clock'} color={palette.green} size={IconSize.ListItem}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'expiration'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity
                        disabled={readonly}
                        onPress={handleExpirationTimePress}>
                        <ListItem.Title><ListItemValue
                            disabled={readonly}
                            style={$listItemValue}
                            value={displayTime || t('nonExpiring')}/></ListItem.Title>
                    </TouchableOpacity>
                    <SimpleLineIcon name={readonly ? 'lock' : 'lock-open'}
                                    color={readonly ? palette.gray3 : palette.white}
                                    size={IconSize.ListItem}/>
                </ListItem>
                <DividerGradient/>

                <UsersPinCode
                    autoSave={true}
                    disabled={role === UserRole.Operator}
                    userRole={role}
                    userCode={code}
                    expirationTime={expirationTime}
                    userUID={uid}
                    showCode={true}/>

                {/*<ListItem containerStyle={$listItem} topDivider={false}>*/}
                {/*    <SimpleLineIcon name={'shield'} color={palette.green} size={IconSize.ListItem}/>*/}
                {/*    <ListItem.Content>*/}
                {/*        <ListItem.Title><ListItemTitle title={'pinCode'}/></ListItem.Title>*/}
                {/*    </ListItem.Content>*/}
                {/*    <TouchableOpacity disabled={role === UserRole.Technician} onPress={handlePinCodePress}>*/}
                {/*        <ListItem.Title><ListItemValue*/}
                {/*            style={$listItemValue}*/}
                {/*            disabled={role === UserRole.Technician}*/}
                {/*            value={code}/></ListItem.Title>*/}
                {/*    </TouchableOpacity>*/}
                {/*    <SimpleLineIcon name={'lock'}*/}
                {/*                    color={role === UserRole.Technician ? palette.gray3 : palette.white}*/}
                {/*                    size={IconSize.ListItem}/>*/}
                {/*</ListItem>*/}
                {/*<DividerGradient/>*/}

                <ListItem containerStyle={$listItem} topDivider={false}>
                    <SimpleLineIcon name={'user'} color={palette.green} size={IconSize.ListItem}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'role'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity
                        disabled={true}
                        onPress={handleRoleOnPress}>
                        <ListItem.Subtitle>
                            <ListItemValue style={$listItemValue}
                                           disabled={true}
                                           value={t(role)}/>
                        </ListItem.Subtitle>
                    </TouchableOpacity>
                    <SimpleLineIcon name={true ? 'lock' : 'lock-open'}
                                    color={true ? palette.gray3 : palette.white}
                                    size={IconSize.ListItem}/>
                </ListItem>
                <DividerGradient/>
            </ListItem.Accordion>

            {expirationTime && <DatePicker
                modal
                title={t('expirationTime')}
                mode={'datetime'}
                minimumDate={minimumDate()}
                open={openDatePicker}
                is24hourSource={'device'}
                date={expirationTime ? new Date(expirationTime) : new Date()}
                onConfirm={(value) => handleConfirmDate(value)}
                onCancel={handleCancelDate}
            />}
        </>
    )
}

