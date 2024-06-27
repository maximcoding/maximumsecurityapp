import React, {FC, useEffect, useState} from "react";
import {
    $accordionListItemIcon,
    $background,
    $listItem,
    $rowCenter,
    $screenWithPadding,
    $textWhite
} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {palette, spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import {Text, TouchableOpacity, View} from "react-native";
import {ListItemValue} from "../../components/ListItem/ListItemValue";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon";
import {IconSize} from "../../theme/sizing";
import {ListItemSubtitle} from "../../components/ListItem/ListItemSubTitle";
import {SegmentedControl} from "../../components/SegmentedControl/SegmentedControl";
import {useApiService} from "../../services/api.service.ts";
import {useStore} from "../../store/app.store.ts";
import {useUserAcl} from "../../hooks/useUserAcl.tsx";

export const AlertsScreen: FC<any> = ({route}) => {

    const {getHubAlerts} = useApiService();
    const body = route?.params?.body;
    const {selectedHubId, uid} = useStore();
    const [expanded, setExpanded] = useState(false);
    const [message, setMessage] = useState<string>();
    const iconColor = expanded ? palette.green : palette.gray1;
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        if (body) {
            setMessage(body)
        }
    }, [body]);

    useEffect(() => {
        getHubAlerts(selectedHubId, uid).then(res => {
            setIsLoading(true);
        });
    }, [selectedHubId]);

    return (<Screen style={{}}>
            <View style={{paddingHorizontal: spacing.xl}}>
                <SegmentedControl options={['All activity', 'Motion', 'Alarm']}/>
            </View>

            <Text style={[$rowCenter, $textWhite]}>{body?.msgRaw}</Text>
            {/*<Text style={$textWhite}>{params?.msg?.title}</Text>*/}
            {/*<Text style={$textWhite}>{new Date(params?.msg?.time)}</Text>*/}
            {/*<Text style={$textWhite}>{params?.msg?.body}</Text>*/}

            {/*<ListItem.Accordion*/}
            {/*    icon={<ChevronIcon direction={ChevronIconDir.right} size={IconSize.RoundButton}/>}*/}
            {/*    containerStyle={$listItem}*/}
            {/*    content={*/}
            {/*        <><IconSvg*/}
            {/*            color={iconColor}*/}
            {/*            style={[$accordionListItemIcon]} name={IconName.Motion}/>*/}
            {/*            <ListItem.Content>*/}
            {/*                <ListItem.Title>*/}
            {/*                    <ListItemTitle title={"Side | 10:52AM"}/>*/}
            {/*                </ListItem.Title>*/}
            {/*                <ListItem.Subtitle><ListItemSubtitle title={'Motion detected | Salon'}/></ListItem.Subtitle>*/}
            {/*            </ListItem.Content>*/}
            {/*        </>*/}
            {/*    }*/}
            {/*    isExpanded={expanded}*/}
            {/*    onPress={() => setExpanded(!expanded)}>*/}
            {/*    <DividerGradient/>*/}
            {/*    <ListItem containerStyle={$listItem} topDivider={false}>*/}
            {/*        <IconSvg color={iconColor} name={IconName.Motion}/>*/}
            {/*        <ListItem.Content>*/}
            {/*            <ListItem.Title><ListItemTitle title={'hardwareVersion'}/></ListItem.Title>*/}
            {/*        </ListItem.Content>*/}
            {/*        <TouchableOpacity onPress={() => {*/}
            {/*        }}>*/}
            {/*            <ListItem.Title><ListItemValue value={''}/></ListItem.Title>*/}
            {/*        </TouchableOpacity>*/}
            {/*    </ListItem>*/}
            {/*    <DividerGradient/>*/}
            {/*    <ListItem containerStyle={$listItem} topDivider={false}>*/}
            {/*        <IconSvg color={iconColor} name={IconName.Settings}/>*/}
            {/*        <ListItem.Content>*/}
            {/*            <ListItem.Title><ListItemTitle title={'cloudRegistrationDate'}/></ListItem.Title>*/}
            {/*        </ListItem.Content>*/}
            {/*        <TouchableOpacity onPress={() => {*/}
            {/*        }}>*/}
            {/*            <ListItem.Title><ListItemValue value={''}/></ListItem.Title>*/}
            {/*        </TouchableOpacity>*/}
            {/*    </ListItem>*/}
            {/*    <DividerGradient/>*/}
            {/*    <ListItem containerStyle={$listItem} topDivider={false}>*/}
            {/*        /!*<IconSvg color={iconColor} name={IconName.UserMenu}/>*!/*/}
            {/*        <ListItem.Content>*/}
            {/*            <ListItem.Title><ListItemTitle title={'receiverVersion'}/></ListItem.Title>*/}
            {/*        </ListItem.Content>*/}
            {/*        <TouchableOpacity onPress={() => {*/}
            {/*        }}>*/}
            {/*            <ListItem.Title><ListItemValue value={''}/></ListItem.Title>*/}
            {/*        </TouchableOpacity>*/}
            {/*    </ListItem>*/}
            {/*    <DividerGradient/>*/}
            {/*    <ListItem containerStyle={$listItem} topDivider={false}>*/}
            {/*        /!*<IconSvg color={iconColor} name={IconName.UserMenu}/>*!/*/}
            {/*        <ListItem.Content>*/}
            {/*            <ListItem.Title><ListItemTitle title={'areaTime'}/></ListItem.Title>*/}
            {/*        </ListItem.Content>*/}
            {/*        <TouchableOpacity onPress={() => {*/}
            {/*        }}>*/}
            {/*            <ListItem.Title><ListItemValue value={''}/></ListItem.Title>*/}
            {/*        </TouchableOpacity>*/}
            {/*    </ListItem>*/}
            {/*    <DividerGradient/>*/}
            {/*    <ListItem containerStyle={$listItem} topDivider={false}>*/}
            {/*        /!*<IconSvg color={iconColor} name={IconName.UserMenu}/>*!/*/}
            {/*        <ListItem.Content>*/}
            {/*            <ListItem.Title><ListItemTitle title={'imei'}/></ListItem.Title>*/}
            {/*        </ListItem.Content>*/}
            {/*        <TouchableOpacity onPress={() => {*/}
            {/*        }}>*/}
            {/*            <ListItem.Title><ListItemValue value={''}/></ListItem.Title>*/}
            {/*        </TouchableOpacity>*/}
            {/*    </ListItem>*/}
            {/*    <DividerGradient/>*/}
            {/*    <ListItem containerStyle={$listItem} topDivider={false}>*/}
            {/*        /!*<IconSvg color={iconColor} name={IconName.UserMenu}/>*!/*/}
            {/*        <ListItem.Content>*/}
            {/*            <ListItem.Title><ListItemTitle title={'systemSoftwareVersion'}/></ListItem.Title>*/}
            {/*        </ListItem.Content>*/}
            {/*        <TouchableOpacity onPress={() => {*/}
            {/*        }}>*/}
            {/*            <ListItem.Title><ListItemValue value={''}/></ListItem.Title>*/}
            {/*        </TouchableOpacity>*/}
            {/*    </ListItem>*/}
            {/*    <DividerGradient/>*/}
            {/*</ListItem.Accordion>*/}
            {/*<DividerGradient/>*/}


        </Screen>
    )
}
