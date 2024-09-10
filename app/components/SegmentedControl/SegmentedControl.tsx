import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {fontFamily, fontSize, palette, spacing, typography} from "../../theme";
import {$borderRadius, $textSmallGray, $textSmallWhite, $textWhite} from "../../shared/styles.ts";
import {ChevronIcon, ChevronIconDir} from "../Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";


export interface SegmentedControlProps {
    options: { title: string, value: string }[];
    selected: string;
    onSelect: (value: string) => any;
}

const LEFT_EDGE = 0;
const RIGHT_EDGE = 3
export const SegmentedControl = ({options, selected, onSelect}: SegmentedControlProps) => {

        const [selectedSegment, setSelectedSegment] = useState(selected);
        const handleSelected = (value: string) => {
            setSelectedSegment(value);
            setTimeout(() => {
                onSelect && onSelect(value);
            }, 0);
        }
        const [minSlice, setMinSlice] = useState(LEFT_EDGE);
        const [maxSlice, setMaxSlice] = useState(RIGHT_EDGE);

        const [showLeft, setShowLeft] = useState(minSlice > LEFT_EDGE);
        const [showRight, setShowRight] = useState(maxSlice < options.length);

        const [visibleOptions, setVisibleOptions] = useState(options.slice(minSlice, maxSlice));

        const handleLeft = () => {
            if (showLeft) {
                setMinSlice(minSlice - 1);
                setMaxSlice(maxSlice - 1);
            }
        }
        const handleRight = () => {
            if (showRight) {
                setMinSlice(minSlice + 1);
                setMaxSlice(maxSlice + 1);
            }
        }

        useEffect(() => {
            setVisibleOptions(options.slice(minSlice, maxSlice));
        }, [minSlice, maxSlice]);

        useEffect(() => {
            setShowLeft(minSlice > LEFT_EDGE);
        }, [minSlice]);

        useEffect(() => {
            setShowRight(maxSlice < options.length);
        }, [maxSlice])


        return (
            <View style={styles.container}>
                {showLeft && <TouchableOpacity onPress={handleLeft}
                                               style={{paddingLeft: 5, width: 30}}>
                    <ChevronIcon direction={ChevronIconDir.left} size={IconSize.RoundButton}/>
                </TouchableOpacity>}
                {
                    visibleOptions.map((option, index) => (
                        <View key={index}
                              style={[styles.option, selectedSegment === option.value && styles.selectedOption]}>
                            <TouchableOpacity
                                key={option?.value}
                                style={[]}
                                onPress={() => handleSelected(option?.value)}
                                activeOpacity={0.3}
                            >
                                <Text
                                    style={[
                                        styles.optionText,
                                        selectedSegment === option?.value ? $textSmallWhite : $textSmallGray,
                                        selectedSegment === option?.value && styles?.selectedOptionText,
                                        {letterSpacing: 1.2}
                                    ]}
                                >
                                    {option?.title}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ))
                }
                {showRight && <TouchableOpacity onPress={handleRight}
                                                style={{paddingLeft: 5, width: 30}}>
                    <ChevronIcon direction={ChevronIconDir.right} size={IconSize.RoundButton}/>
                </TouchableOpacity>
                }
            </View>
        )

    }
;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: palette.blackLight,
        borderRadius: $borderRadius,
        alignItems: 'center',
        padding: spacing.xxs,
    },
    option: {
        flex: 1,
        padding: spacing.xxs,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    selectedOption: {
        backgroundColor: palette.gray3,
    },
    optionText: {
        ...$textSmallWhite,
    },
    selectedOptionText: {
        fontWeight: '600',
    },
});

