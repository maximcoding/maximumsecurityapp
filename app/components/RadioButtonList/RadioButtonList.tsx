import React, {useState} from 'react';
import {View, Text} from 'react-native';
import RadioButton from "../RadioButton/RadioButton.tsx";

export interface RadioButtonListProps {
    options: { key: string, text: string }[]
}

const RadioButtonList = ({options}: RadioButtonListProps) => {
    const [checked, setChecked] = useState('first');

    return (
        <View>
            {options.map(option => (
                <View key={option.key} style={{flexDirection: 'row', alignItems: 'center', padding: 10}}>
                    <RadioButton
                        value={option.key}
                        status={checked === option.key ? 'checked' : 'unchecked'}
                        onPress={() => setChecked(option.key)}
                    />
                    <Text onPress={() => setChecked(option.key)}>{option.text}</Text>
                </View>
            ))}
        </View>
    );
};

export default RadioButtonList;
