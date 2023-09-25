import React from 'react';
import {fireEvent, render} from '@testing-library/react-native';
import {Button} from "./Button";
import '@testing-library/jest-dom';

describe('Button', () => {
  it('renders the button with the given title', () => {
    const {getByTestId} = render(<Button title="Click me" onPress={() => {
    }}/>);
    const buttonText = getByTestId('button-text');
    // @ts-ignore
    expect(buttonText)?.toHaveTextContent('Click me');
  });

  it('calls the onPress function when the button is pressed', () => {
    const onPressMock = jest.fn();
    const {getByTestId} = render(<Button title="Click me" onPress={onPressMock}/>);
    const button = getByTestId('button');

    fireEvent.press(button);
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });
});
