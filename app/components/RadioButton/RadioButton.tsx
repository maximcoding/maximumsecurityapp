import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

interface RadioButtonProps {
    color?: string;
    value: string;
    status: 'checked' | 'unchecked';
    onPress: () => void;
    label?: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({ color = '#6200ea', value, status, onPress, label }) => {
    return (
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <View style={[styles.radio, { borderColor: color }]}>
                {status === 'checked' && <View style={[styles.innerCircle, { backgroundColor: color }]} />}
            </View>
            {label && <Text style={styles.label}>{label}</Text>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
    },
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    label: {
        marginLeft: 10,
        fontSize: 16,
        color: '#333',
    },
});

export default RadioButton;
