import React from 'react';
import {TouchableOpacity, Text} from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
}

const Button: React.FC<ButtonProps> = ({title, onPress}) => (
  <TouchableOpacity testID="button" onPress={onPress}>
    <Text testID="button-text">{title}</Text>
  </TouchableOpacity>
);

export default Button;
