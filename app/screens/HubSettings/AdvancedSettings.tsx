import {Screen} from "../../components/Screen/Screen.tsx";
import {$accordionListItemIcon, $disabled, $grayedOut, $listItem, $screenWithPadding} from "../../shared/styles.ts";
import {ListItem} from "@rneui/base";
import {navigate} from "../../navigators";
import {IconSvg, ScreenX} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import React, {useState} from "react";
import {TouchableOpacity} from "react-native";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {palette} from "../../theme";
import {useHubName} from "../../hooks/useHubName.tsx";
import {useTranslation} from "react-i18next";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";

export enum HUB_ADVANCED_SETTINGS_NAVIGATIONS {
    SystemOptions = 'systemOptions',
    ReportToCMS = 'reportToTheCMS',
    SelectedCMS = 'selectedCMS',
    ExpandersAndKeyboards = 'expandersAndKeyboards',
    PGM = 'pgm',
    ManageReports = 'manageReports',
    DeleteSystem = 'deleteSystem',
}

export enum HUB_ADVANCED_SETTINGS_SYSTEM_OPTIONS_NAVIGATIONS {
    GeneralSettings = 'generalSettings',
    AutomaticActivationTimer = 'automaticActivationTimer',
    Holidays = 'holidays',
}


export const AdvancedSettings = () => {

    const {hubName} = useHubName();
    const {t} = useTranslation();
    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<ScreenX preset={'scroll'} contentContainerStyle={{flex: 1}} safeAreaEdges={["top", "bottom"]}>

            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={
                    <>
                        <IconSvg
                            color={iconColor}
                            style={[$accordionListItemIcon]} name={IconName.Settings}/>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={HUB_ADVANCED_SETTINGS_NAVIGATIONS.SystemOptions}/></ListItem.Title>
                            {/*<ListItem.Subtitle><ListItemSubtitle title={'versions'}/></ListItem.Subtitle>*/}
                        </ListItem.Content>
                    </>
                }
                isExpanded={expanded}
                onPress={() => setExpanded(!expanded)}>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    <IconSvg color={iconColor} name={IconName.Ring}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'generalSettings'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    <IconSvg color={iconColor} name={IconName.Clock}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'automaticActivationTimer'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    <IconSvg color={iconColor} name={IconName.Scheduler}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'holidays'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
            </ListItem.Accordion>

            <DividerGradient/>

            {/*<ListItem*/}
            {/*    onPress={() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.ReportToCMS,*/}
            {/*        {breadcrumbs: [hubName, t('CMSList')]})}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Report}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle*/}
            {/*            title={HUB_ADVANCED_SETTINGS_NAVIGATIONS.ReportToCMS}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            <ListItem
                onPress={() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.ExpandersAndKeyboards)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Keyboard} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_ADVANCED_SETTINGS_NAVIGATIONS.ExpandersAndKeyboards}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.PGM)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Pgm} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_ADVANCED_SETTINGS_NAVIGATIONS.PGM}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.ManageReports)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Report} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_ADVANCED_SETTINGS_NAVIGATIONS.ManageReports}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_ADVANCED_SETTINGS_NAVIGATIONS.DeleteSystem)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.DeleteCross} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_ADVANCED_SETTINGS_NAVIGATIONS.DeleteSystem}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>
        </ScreenX>
    )
}
