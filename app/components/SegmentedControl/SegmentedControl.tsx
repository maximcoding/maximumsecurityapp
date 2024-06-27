import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';


export interface SegmentedControlProps {
    options: string[];
    selected: string;
    onSelect: (value: string) => any;
}
export const SegmentedControl = ({options, selected, onSelect}: SegmentedControlProps) => {

    const handleSelected = (value: string) => {
        onSelect && onSelect(value);
    }

    return (
        <View style={styles.container}>
            {options.map((option) => (
                <TouchableOpacity
                    key={option}
                    style={[
                        styles.option,
                        // Add the selectedOptionStyle if this option is selected
                        selected === option && styles.selectedOption
                    ]}
                    onPress={() => handleSelected(option)}
                    activeOpacity={0.7}
                >
                    <Text
                        style={[
                            styles.optionText,
                            // Add the selectedOptionText style if this option is selected
                            selected === option && styles.selectedOptionText
                        ]}
                    >
                        {option}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#333',
        borderRadius: 5,
        padding: 2,
    },
    option: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    selectedOption: {
        backgroundColor: '#555',
    },
    optionText: {
        color: 'white',
        fontSize: 16,
    },
    selectedOptionText: {
        fontWeight: '600',
    },
});

