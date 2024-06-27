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
import {flatMap} from "../../utils";
import {Colors} from "react-native/Libraries/NewAppScreen";
import {useTranslation} from "react-i18next";
import {formatDate, parseTimeToDate} from "../../utils/formatDate.ts";

export const AlertsScreen: FC<any> = ({route}) => {

    const {t} = useTranslation();
    const {getHubAlerts} = useApiService();
    const body = route?.params?.body;
    const {selectedHubId, uid} = useStore();
    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;
    const [isLoading, setIsLoading] = useState(false);
    const [alerts, setAlerts] = useState([]);
    const segments = [
        t('allActivity'),
        t('motion'),
        t('alarm')];

    const [selectedSegment, setSelectedSegment] = useState(segments[0])

    const getData = async () => getHubAlerts(uid, selectedHubId);
    useEffect(() => {
        getData().then(res => {
            console.log(flatMap(res));
            setAlerts(flatMap(res));
            setIsLoading(true);
        });
    }, [selectedHubId]);

    const handleSelectSegment = (value: string) => setSelectedSegment(value);

    return (<Screen style={{}}>
            <View style={{paddingHorizontal: spacing.xl}}>
                <SegmentedControl onSelect={value => handleSelectSegment(value)} selected={selectedSegment}
                                  options={segments}/>
            </View>
            <View>
                {alerts?.map(alert => {
                    return <View>
                        <ListItem containerStyle={$listItem} topDivider={false}>
                            <IconSvg color={palette.orange} name={IconName.Ring}/>
                            <ListItem.Content>
                                {/*<ListItem.Title><ListItemTitle title={new Date(alert.timestamp).toUTCString()}/></ListItem.Title>*/}
                                <ListItem.Subtitle><ListItemSubtitle title={alert?.message}/></ListItem.Subtitle>
                            </ListItem.Content>
                            {/*<TouchableOpacity onPress={() => {}}>*/}
                            {/*    <ListItem.Title><ListItemValue value={alert?.message}/></ListItem.Title>*/}
                            {/*</TouchableOpacity>*/}
                        </ListItem>
                        <DividerGradient/>
                    </View>
                })}
            </View>
        </Screen>
    )
}
