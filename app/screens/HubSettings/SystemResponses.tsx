import React, {useCallback, useEffect, useState} from "react";
import {Screen} from "../../components/Screen/Screen.tsx";
import {useStore} from "../../store/app.store.ts";
import {useApiService} from "../../services/api.service.ts";
import {SystemEvent} from "../../types/sysResponse.ts";
import debounce from "../../utils/debounce.ts";
import {ListItem} from "@rneui/base";
import {$listItem} from "../../shared/styles.ts";
import {spacing} from "../../theme";
import {MultiButton} from "../../components/MultiButton/MultiButton.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {Loader} from "../../components/Loader.tsx";

export const SystemResponses = () => {
    const {selectedHubId} = useStore();
    const {setSysRespSysEvent, getSysRespSysEvent} = useApiService();
    const [sysEve, setSysEve] = useState<SystemEvent>(null);

    const handleSysEventChange = useCallback((key: keyof SystemEvent) => (value: number[]) => {
        setSysEve(prevSysEve => {
            const updatedValue = value.join(',');
            const updatedSysEve = { ...prevSysEve, [key]: updatedValue };
            const call = async () => await setSysRespSysEvent(selectedHubId, updatedSysEve);
            debounce(call(), 500);

            return updatedSysEve;
        });
    }, [selectedHubId, setSysRespSysEvent]);


    const multiButtonOptions = [
        { label: 'report', value: 1 },
        { label: 'siren', value: 2 },
        { label: 'phoneSmall', value: 3 },
        { label: 'smsGSM', value: 4 },
        // { label: 'relay', value: 5 },
    ];

    // Fetch System Event on Component Mount or when Hub ID Changes
    useEffect(() => {
        const fetchSysEvent = async () => {
            const res = await getSysRespSysEvent(selectedHubId);
            setSysEve(res);
        }
        fetchSysEvent();
    }, [selectedHubId, getSysRespSysEvent]);

    const parseEventValues = (value?: string): number[] => {
        return value ? value.split(',').map(Number) : [];
    }

    if(!sysEve) {
        return <Loader/>
    }


    return (
        <Screen>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'alerts'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.alarm)}
                    column={true}
                    onPress={handleSysEventChange('alarm')}
                />
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'commFail'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.commFail)}
                    column={true}
                    onPress={handleSysEventChange('commFail')}
                />
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'lowBat'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.lowBat)}
                    column={true}
                    onPress={handleSysEventChange('lowBat')}
                />
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'powerDrop'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.powerDrop)}
                    column={true}
                    onPress={handleSysEventChange('powerDrop')}
                />
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'rfJam'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.rfJam)}
                    column={true}
                    onPress={handleSysEventChange('rfJam')}
                />
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'robberyCode'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.robberyCode)}
                    column={true}
                    onPress={handleSysEventChange('robberyCode')}
                />
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <MultiButton
                    title={'tamper'}
                    buttons={multiButtonOptions}
                    values={parseEventValues(sysEve.tamper)}
                    column={true}
                    onPress={handleSysEventChange('tamper')}
                />
            </ListItem>
        </Screen>
    );
}
