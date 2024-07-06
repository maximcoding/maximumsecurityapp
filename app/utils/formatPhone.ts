function formatPhoneNumber(phoneNumber) {
    if (!phoneNumber) {
        return '';
    }
    // Extract the country code
    const countryCode = phoneNumber.slice(0, 4); // +972
    const restOfNumber = phoneNumber.slice(4); // 540001122

    // Split the rest of the number into parts
    const part1 = restOfNumber.slice(0, 2); // 54
    const part2 = restOfNumber.slice(2, 5); // 000
    const part3 = restOfNumber.slice(5, 9); // 1122

    return `( ${countryCode} ) ${part1}-${part2}${part3}`;
}

export default formatPhoneNumber
