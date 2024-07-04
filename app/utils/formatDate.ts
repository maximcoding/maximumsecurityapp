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

export const getTimeFormatted = (value?: Date) => {
    const date = new Date(value || null);
    const hours = date.getHours().toString().padStart(2, '0'); // Formats the hour to 2 digits
    const minutes = date.getMinutes().toString().padStart(2, '0'); // Formats the minute to 2 digits
    return `${hours}:${minutes}`;
}

export const parseTimeToDate = (timeString: string) => {
    const today = new Date(); // Create a date object containing the current date and time
    const [hours, minutes] = timeString.split(':'); // Split the string by the colon to get hours and minutes

    // Set hours and minutes from the time string
    today.setHours(parseInt(hours, 10));
    today.setMinutes(parseInt(minutes, 10));
    today.setSeconds(0); // Optional: reset seconds to 0
    today.setMilliseconds(0); // Optional: reset milliseconds to 0

    return today;
}

export const getDateTimeFormatted = (value?: Date) => {
    const data = new Date(value || null);
    // Extracting components from the date object
    const day = data.getDate().toString().padStart(2, '0');
    const month = (data.getMonth() + 1).toString().padStart(2, '0'); // getMonth() returns month from 0-11
    const year = data.getFullYear();
    const hours = data.getHours().toString().padStart(2, '0');
    const minutes = data.getMinutes().toString().padStart(2, '0');

    // Formatting the date and time in the desired format: DD-MM-YYYY HH:MM
    return `${day}-${month}-${year} ${hours}:${minutes}`;
}

export const parseDateTime = (dateTimeString: string) => {
    // Split the date and time parts
    const [datePart, timePart] = dateTimeString.split(' ');

    // Split the date part into day, month, and year
    const [day, month, year] = datePart.split('-').map(num => parseInt(num, 10));

    // Split the time part into hours and minutes
    const [hours, minutes] = timePart.split(':').map(num => parseInt(num, 10));

    // Create a new Date object using the year, month (adjusted for zero-based index), day, hours, and minutes
    const date = new Date(year, month - 1, day, hours, minutes, 0, 0);

    return date;
}

export const categorizeDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();

    // Set time part of today to 00:00:00 for accurate day comparison
    today.setHours(0, 0, 0, 0);

    // Calculate the difference in days
    // @ts-ignore
    const diffTime = today - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "today";
    if (diffDays === 1) return "yesterday";
    return `${diffDays} days ago`;
}

export const sortDates = (data) => {
    return data.map(item => ({...item, category: categorizeDate(item.timestamp)}))
        .sort((a, b) => {
            const order = ["today", "yesterday"];
            const aCategory = order.includes(a.category) ? order.indexOf(a.category) : parseInt(a.category);
            const bCategory = order.includes(b.category) ? order.indexOf(b.category) : parseInt(b.category);
            return aCategory - bCategory;
        });
}


