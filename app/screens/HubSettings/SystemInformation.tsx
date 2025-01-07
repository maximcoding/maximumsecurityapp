import {ListItem} from "@rneui/base";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {$accordionListItemIcon, $listItem} from "../../shared/styles.ts";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import React, {useEffect, useState} from "react";
import {HUB_SETTINGS_NAVIGATIONS} from "./HubSettingsScreen.tsx";
import {palette, spacing} from "../../theme";
import {useStore} from "../../store/app.store.ts";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {useHubName} from "../../hooks/useHubName.tsx";
import {REACT_APP_VERSION} from "../../../App.tsx";
import {useApiService} from "../../services/api.service.ts";

export const SystemInformation = () => {

    const [expanded, setExpanded] = useState(false);
    const [deviceInfo, setDeviceInfo] = useState();
    const {uid, updateHubName, selectedHubName} = useStore();
    const {setDeviceName} = useHubName();
    const iconColor = expanded ? palette.green : palette.gray1;
    const {selectedHubId} = useStore();
    const {getReportedInfo} = useApiService();


    useEffect(() => {
        getReportedInfo(selectedHubId).then(res => setDeviceInfo(res));
    }, [selectedHubId]);
    const changeHubName = async (value) => {
        try {
            await setDeviceName(uid, selectedHubId, value?.trim());
            updateHubName(selectedHubId, value?.trim());
        } catch (e) {
        }
    }

    return (<><ListItem.Accordion
            icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
            containerStyle={$listItem}
            content={<>
                <IconSvg
                    color={iconColor}
                    style={[$accordionListItemIcon]} name={IconName.Settings}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.SystemInformation}/></ListItem.Title>
                    {/*<ListItem.Subtitle><ListItemSubtitle title={'versions'}/></ListItem.Subtitle>*/}
                </ListItem.Content>
            </>}
            isExpanded={expanded}
            onPress={() => setExpanded(!expanded)}>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true}
                      topDivider={false}>
                <ListItemInput
                    placeholder={'enterHubName'}
                    value={selectedHubName} onChange={(value) => changeHubName(value)}
                    title={'hubName'}/>
            </ListItem>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true}
                      topDivider={false}>
                <ListItemInput
                    inputStyle={{width: 180}}
                    placeholder={'imei'}
                    disabled={true}
                    value={selectedHubId} onChange={() => {
                }}
                    title={'imei'}/>
            </ListItem>
            <DividerGradient/>

            {deviceInfo && <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={false}
                                     topDivider={false}>
                <ListItemInput placeholder={''}
                               disabled={true}
                               value={deviceInfo['lora'] + ' (lora)'}
                               title={'hardwareVersion'}/>
            </ListItem>}
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={false}
                      topDivider={false}>
                <ListItemInput placeholder={''}
                               disabled={true}
                               value={''} onChange={() => {
                }}
                               title={'cloudRegistrationDate'}/>
            </ListItem>
            <DividerGradient/>

            {deviceInfo && <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={false}
                                     topDivider={false}>
                <ListItemInput placeholder={''}
                               disabled={true}
                               inputStyle={{width: 300}}
                               value={deviceInfo['app']?.slice(10)}
                               title={'buildVersion'}/>
            </ListItem>}
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={false}
                      topDivider={false}>
                <ListItemInput placeholder={''}
                               disabled={true}
                               value={''} onChange={() => {
                }}
                               title={'receiverVersion'}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} topDivider={false}>
                <ListItemInput placeholder={''}
                               inputStyle={{width: 250}}
                               disabled={true}
                               value={deviceInfo?.geoLocation?.timeZoneName + ' ull(' + deviceInfo?.geoLocation?.timeZone + ' ' + ')'}
                               title={'areaTime'}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} topDivider={false}>
                <ListItemInput placeholder={''}
                               disabled={true}
                               inputStyle={{width: 100}}
                               value={REACT_APP_VERSION} onChange={() => {
                }}
                               title={'systemSoftwareVersion'}/>
            </ListItem>

        </ListItem.Accordion>
        </>
    )
}
