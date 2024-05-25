import {ListItem} from "@rneui/base";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {IconSize} from "../../../theme/sizing";
import {$accordionListItemIcon, $listItem} from "../../../shared/styles";
import {IconSvg} from "../../../components";
import {IconName} from "../../../assets";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../../components/DividerGradient";
import {TouchableOpacity} from "react-native";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";
import React, {useState} from "react";
import {HUB_SETTINGS_NAVIGATIONS} from "./Settings";
import {palette} from "../../../theme";
import {useStore} from "../../../store/app.store";

export const SystemInformation = () => {

    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;
    const {selectedHubId} = useStore()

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

            <ListItem containerStyle={$listItem} topDivider={false}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'imei'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={selectedHubId}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>

            <DividerGradient/>

            <ListItem containerStyle={$listItem} topDivider={false}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'hardwareVersion'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>

            <DividerGradient/>
            <ListItem containerStyle={$listItem} topDivider={false}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'cloudRegistrationDate'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={$listItem} topDivider={false}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'receiverVersion'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={$listItem} topDivider={false}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'areaTime'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={$listItem} topDivider={false}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'systemSoftwareVersion'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>
        </ListItem.Accordion><DividerGradient/></>
)
}