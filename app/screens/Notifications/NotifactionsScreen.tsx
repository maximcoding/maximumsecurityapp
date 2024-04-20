import React, {FC, useState} from "react";
import {$accordionListItemIcon, $background, $listItem, $screenWithPadding} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {palette, spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import {TouchableOpacity, View} from "react-native";
import {ListItemValue} from "../../components/ListItem/ListItemValue";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon";
import {IconSize} from "../../theme/sizing";
import {ListItemSubtitle} from "../../components/ListItem/ListItemSubTitle";
import {SegmentedControl} from "../../components/SegmentedControl/SegmentedControl";

interface NotificationsProps {
}

export const NotificationsScreen: FC<NotificationsProps> = () => {


    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<Screen style={{}}>
            <View style={{paddingHorizontal: spacing.xl}}>
                <SegmentedControl options={['All activity', 'Motion', 'Alarm']}/>
            </View>
            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.right} size={IconSize.RoundButton}/>}
                containerStyle={$listItem}
                content={
                    <><IconSvg
                        color={iconColor}
                        style={[$accordionListItemIcon]} name={IconName.Motion}/>
                        <ListItem.Content>
                            <ListItem.Title>
                                <ListItemTitle title={"Side | 10:52AM"}/>
                            </ListItem.Title>
                            <ListItem.Subtitle><ListItemSubtitle title={'Motion detected | Salon'}/></ListItem.Subtitle>
                        </ListItem.Content>
                    </>
                }
                isExpanded={expanded}
                onPress={() => setExpanded(!expanded)}>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    <IconSvg color={iconColor} name={IconName.Motion}/>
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
                    <IconSvg color={iconColor} name={IconName.Settings}/>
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
                        <ListItem.Title><ListItemTitle title={'imei'}/></ListItem.Title>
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
            </ListItem.Accordion>
            <DividerGradient/>


        </Screen>
    )
}
