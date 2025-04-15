export const createExpirationTime = (param?: Date) => {
    const date = param ? param : new Date();
    if (!param) {
        date.setDate(date.getDate() + 7);
    }
    return Math.floor(date.getTime());
}

export const createRandom4DigitPinCode = () => {
    // Generate a random number between 1000 and 9999.
    const randomNumber = Math.floor(Math.random() * 9000) + 1000;
    // Return the random 4-digit number.
    return randomNumber;
}


export const convertUTCToTimezone = (utcString) => {
    const offsetMinutes = -new Date().getTimezoneOffset();
    const utcDate = new Date(utcString);
    const localTime = new Date(utcDate.getTime() + offsetMinutes * 60 * 1000);
    return localTime.toISOString(); // You can format this as needed
}

export const convertLocalToUTC = (localString) => {
    const offsetMinutes = -new Date().getTimezoneOffset();
    const localDate = new Date(localString);
    const utcDate = new Date(localDate.getTime() - offsetMinutes * 60 * 1000);
    return utcDate.toISOString();
};

export const getISOTimeString = (date?: Date) => {
    const isoUTC = date ? new Date(date).toISOString() : new Date().toISOString();
    return new Date(isoUTC).getTime().toString();
}
