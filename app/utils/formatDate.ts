import format from "date-fns/format";
import parseISO from "date-fns/parseISO";
import ar from "date-fns/locale/ar-SA";
import ko from "date-fns/locale/ko";
import en from "date-fns/locale/en-US";
import differenceInBusinessDays from 'date-fns/differenceInBusinessDays';
import differenceInDays from 'date-fns/differenceInDays';

import {currentLocale} from "../i18n";

type Options = Parameters<typeof format>[2]

const getLocale = (): any => {
    const locale = currentLocale().split("-")[0];
    return locale === "ar" ? ar : locale === "ko" ? ko : en;
};

export const formatDate = (date: string, dateFormat?: string, options?: Options) => {
    // const locale = getLocale();
    // const dateOptions = {
    //   ...options,
    //   locale
    // };
    return format(parseISO(date), dateFormat ?? "MMM dd, yyyy,hh:mm");
};


export const secondsToMinutesAndSeconds = (seconds) => {
    // Calculate minutes (floor division)
    const minutes = seconds ? Math.floor(seconds / 60) : 0;
    // Get remaining seconds (modulo)
    const remainingSeconds = seconds ? seconds % 60 : 0;

    return {minutes, seconds: remainingSeconds};
}

export const minutesAndSecondsToSeconds = (minutes, seconds) => {
    // Calculate total seconds from minutes
    const secondsFromMinutes = minutes ? minutes * 60 : 0;
    // Add the individual seconds
    return secondsFromMinutes + (seconds || 0);
}
