import React, {useState, useEffect} from 'react';
import {Text} from 'react-native';
import {$textCenter, $textWhite} from "../../shared/styles";
import {useTranslation} from "react-i18next";

const CountdownTimer = ({initialSeconds, onTimeout}) => {
    const [seconds, setSeconds] = useState(initialSeconds);
    const {t} = useTranslation();

    useEffect(() => {
        const intervalId = setInterval(() => {
            if (seconds > 0) {
                setSeconds(prevSeconds => prevSeconds - 1);
            } else {
                clearInterval(intervalId);
                if (onTimeout) {
                    onTimeout();
                }
            }
        }, 1000);

        return () => clearInterval(intervalId);
    }, [seconds, onTimeout]);

    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const remainingSeconds = time % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };

    return (<Text style={$text}>{t('retryAfterSeconds', {seconds: formatTime(seconds)})}</Text>);
};

export default CountdownTimer;

const $text = {
    ...$textWhite,
    ...$textCenter,
}