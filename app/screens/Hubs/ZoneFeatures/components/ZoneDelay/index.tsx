import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {spacing} from "../../../../../theme";
import {TextLabel} from "../shared/TextLabel";
import {$textSmallGray, $textSmallWhite, $textWhite} from "../../../../../shared/styles";
import React, {forwardRef, Ref, useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {$inputWidth, $featuresScreenInput, $zoneFeaturesRow} from "../shared/styles";
import {ChevronIcon, ChevronIconDir} from "../../../../../components/Header/ChevronIcon";
import {IconSize} from "../../../../../theme/sizing";
import {TextInput} from "react-native";
import {
    minutesAndSecondsToSeconds, secondsToMinutesAndSeconds
} from "../../../../../utils/formatDate";
import {Zone} from "../../../../../types/zone";

const max = 59
const min = 0;


const parseValue = (value) => {
    let parsed = value;
    if (value <= min) {
        parsed = max - Math.abs(value);
    }
    if (parsed > max) {
        parsed = min;
    }
    if (isNaN(Number(parsed))) {
        parsed = min;
    }
    return parsed;
}

export interface EntryProps {
    value: number;
    onChange: (value) => void;
}

export interface EntryInputProps {
    min: number;
    sec: number;
    onMinChange: (min: number) => void;
    onSecChange: (sec: number) => void;
}

export const EntryMinRef = forwardRef(({value, onChange}: EntryProps, ref: Ref<any>) => {

    const {t} = useTranslation();
    return <View style={styles.inputContainer}>
        <TextInput
            ref={ref}
            style={styles.input}
            value={value + ''}
            keyboardType={'numeric'}
            maxLength={2}
            onChange={onChange}/>
        <Text style={styles.underInputLabel} numberOfLines={1}>{t('min')}</Text>
    </View>
});
export const EntrySecRef = forwardRef(({value, onChange}: EntryProps, ref: Ref<any>) => {

    const {t} = useTranslation();

    return (<View style={styles.inputContainer}>
        <TextInput
            ref={ref}
            style={styles.input}
            value={value + ''}
            keyboardType={'numeric'}
            maxLength={2}
            onChange={onChange}/>
        <Text style={styles.underInputLabel} numberOfLines={1}>{t('sec')}</Text>
    </View>)
})
export const EntryDelay = ({onMinChange, onSecChange, min, sec}: EntryInputProps) => {

    const entryMinRef = useRef(null);
    const entrySecRef = useRef(null);

    const isMinInFocus = () => entryMinRef.current && entryMinRef.current.isFocused();
    const isSecInFocus = () => entrySecRef.current && entrySecRef.current.isFocused();

    const handleMinChange = (value) => {
        const parsed = parseValue(value);
        onMinChange && onMinChange(parsed);
    }
    const handleSecChange = (value) => {
        const parsed = parseValue(value);
        onSecChange && onSecChange(parsed);
    }

    const scrollUp = () => {
        if (isMinInFocus()) {
            handleMinChange(min + 1);
        } else {
            handleSecChange(sec + 1);
        }
    }
    const scrollDown = () => {
        if (isMinInFocus()) {
            handleMinChange(min - 1);
        } else {
            handleSecChange(sec - 1);
        }
    }

    return (<View>
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <TextLabel text={'entryDelay'}/>
                <View style={styles.minSecContainer}>
                    <EntryMinRef
                        ref={entryMinRef}
                        value={min}
                        onChange={handleMinChange}/>
                    <Text style={styles.semiColumn}>:</Text>
                    <EntrySecRef
                        ref={entrySecRef}
                        value={sec}
                        onChange={handleSecChange}/>
                </View>
            </View>
            <DelayScroller value={11} onDown={scrollDown} onUp={scrollUp}/>
        </View>
    </View>)
}
export const ExitDelay = ({onSecChange, onMinChange, sec, min}: EntryInputProps) => {

    const entryMinRef = useRef(null);
    const entrySecRef = useRef(null);

    const isMinInFocus = () => entryMinRef.current && entryMinRef.current.isFocused();
    const isSecInFocus = () => entrySecRef.current && entrySecRef.current.isFocused();

    const handleMinChange = (value) => {
        const parsed = parseValue(value);
        onMinChange && onMinChange(parsed);
    }
    const handleSecChange = (value) => {
        const parsed = parseValue(value);
        onSecChange && onSecChange(parsed);
    }
    const scrollUp = () => {
        if (isMinInFocus()) {
            handleMinChange(min + 1);
        } else {
            handleSecChange(sec + 1);
        }
    }
    const scrollDown = () => {
        if (isMinInFocus()) {
            handleMinChange(min - 1);
        } else {
            handleSecChange(sec - 1);
        }
    }

    return (<View>
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <TextLabel text={'exitDelay'}/>
                <View style={styles.minSecContainer}>
                    <EntryMinRef
                        ref={entryMinRef}
                        value={min}
                        onChange={onMinChange}/>
                    <Text style={styles.semiColumn}>:</Text>
                    <EntrySecRef
                        ref={entrySecRef}
                        value={sec}
                        onChange={onSecChange}/>
                </View>
            </View>
            <DelayScroller value={11} onDown={scrollDown} onUp={scrollUp}/>
        </View>
    </View>)
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    inputContainer: {
        paddingVertical: spacing.xs,
    },
    semiColumn: {
        ...$textSmallGray,
        bottom: 18,
        paddingHorizontal: spacing.xs,
    },
    inputRow: {
        alignItems: 'flex-start',
    },
    minSecContainer: {flexDirection: 'row', alignItems: 'center'},
    input: $featuresScreenInput,
    underInputLabel: {
        ...$textSmallGray,
        textAlign: 'center',
    }
})

export interface DelayScrollerProps {
    value: number;
    onUp: (value: number) => any;
    onDown: (value: number) => any;
}

const DelayScroller = (props: DelayScrollerProps) => {

    const onPressUp = () => {
        const {onUp, value} = props;
        onUp && onUp(value);
    }

    const onPressDown = () => {
        const {onDown, value} = props;
        onDown && onDown(value);
    }

    return (<View style={{padding: spacing.sm}}>
        <TouchableOpacity onPress={onPressUp}>
            <ChevronIcon direction={ChevronIconDir.up} size={IconSize.Button}/>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressDown}>
            <ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>
        </TouchableOpacity>
    </View>)
}


export interface ZoneDelayProps {
    enterDelaySeconds: number;
    exitDelaySeconds: number;
    onUpdate: (obj: Partial<Zone>) => any;
}

export const ZoneDelay = ({enterDelaySeconds, exitDelaySeconds, onUpdate}: ZoneDelayProps) => {

    const [entryDelayMin, setEntryDelayMin] = useState<any>(0);
    const [entryDelaySec, setEntryDelaySec] = useState<any>(0);

    const [exitDelayMin, setExitDelayMin] = useState<any>(0);
    const [exitDelaySec, setExitDelaySec] = useState<any>(0);

    useEffect(() => {
        const {minutes, seconds} = secondsToMinutesAndSeconds(enterDelaySeconds);
        setEntryDelayMin(minutes);
        setEntryDelaySec(seconds);
    }, [enterDelaySeconds]);

    useEffect(() => {
        const {minutes, seconds} = secondsToMinutesAndSeconds(exitDelaySeconds);
        setExitDelayMin(minutes);
        setExitDelaySec(seconds);
    }, [exitDelaySeconds])

    const enterMinChange = (minutes) => {
        onUpdate({enterDelay: minutesAndSecondsToSeconds(minutes, entryDelaySec)})
    }
    const enterSecChange = (seconds) => {
        onUpdate({enterDelay: minutesAndSecondsToSeconds(entryDelayMin, seconds)})
    }
    const exitMinChange = (minutes) => {
        onUpdate({exitDelay: minutesAndSecondsToSeconds(minutes, exitDelaySec)})
    }

    const exitSecChange = (seconds) => {
        onUpdate({exitDelay: minutesAndSecondsToSeconds(exitDelayMin, seconds)})
    }

    return (<View style={[$zoneFeaturesRow,{paddingVertical: 0}]}>

        <View style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
            <EntryDelay min={entryDelayMin}
                        onMinChange={value => enterMinChange(value)}
                        onSecChange={value => enterSecChange(value)}
                        sec={entryDelaySec}/>

        </View>

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <ExitDelay min={exitDelayMin}
                       onMinChange={value => exitMinChange(value)}
                       sec={exitDelaySec}
                       onSecChange={value => exitSecChange(value)}/>

        </View>

    </View>)
}


