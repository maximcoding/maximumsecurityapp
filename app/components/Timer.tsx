import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Button} from "./Buttons/Button";
import {useTranslation} from "react-i18next";
import {$textCenter, $textSmall} from "../shared/styles";

export interface ITimer {
    stop: boolean;
    activate: boolean;
    onRetry: () => any;
}

const Timer = (props: ITimer) => {
    const [seconds, setSeconds] = useState(60);
    const [isActive, setIsActive] = useState(props.activate);
    const {t} = useTranslation();

    useEffect(() => {
        let intervalId;
        if (isActive && seconds > 0) {
            intervalId = setInterval(() => {
                setSeconds(prevSeconds => prevSeconds - 1);
            }, 1000);
        } else if (isActive && seconds === 0) {
            setIsActive(false);
        }
        return () => clearInterval(intervalId);
    }, [isActive, seconds]);

    const onRetry = () => {
        props.onRetry && props.onRetry();
        setSeconds(60);
    };

    return (<View>
        {isActive && <Text style={styles.timer}>{t('retryAfterSeconds', {seconds: seconds})}</Text>}
        {!isActive && seconds === 0 && <Button title={t('retry')} onPress={onRetry}/>}
    </View>)
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timer: {
        ...$textSmall,
        ...$textCenter,
        marginBottom: 20,
    },
});

export default Timer;
