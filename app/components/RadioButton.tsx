import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const RadioButton = ({ options, onSelect }) => {
    const [selectedOption, setSelectedOption] = useState(null);

    const handlePress = (option) => {
        setSelectedOption(option);
        if (onSelect) {
            onSelect(option);
        }
    };

    return (
        <View>
            {options.map((option, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.optionContainer}
                    onPress={() => handlePress(option)}
                    accessible={true}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: selectedOption === option }}
                >
                    <View style={[
                        styles.circle,
                        selectedOption === option ? styles.selectedCircle : null,
                    ]} />
                    <Text style={styles.optionText}>{option.label}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    circle: {
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#000',
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#000',
    },
    optionText: {
        fontSize: 16,
    }
});

export default RadioButton;
