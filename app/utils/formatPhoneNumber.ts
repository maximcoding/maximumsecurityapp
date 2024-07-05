function formatPhoneNumberWithCountryCode(phoneNumber: string, countryCode: string) {
    // Remove any existing plus sign to standardize the input
    let standardizedPhoneNumber = phoneNumber.startsWith('+') ? phoneNumber.substring(1) : phoneNumber;

    // Check if the phone number already starts with the country code
    if (standardizedPhoneNumber.startsWith(countryCode)) {
        return '+' + standardizedPhoneNumber;
    } else if (standardizedPhoneNumber.startsWith('0')) {
        // If the phone number starts with '0', replace '0' with the country code
        return '+' + countryCode + standardizedPhoneNumber.substring(1);
    } else {
        // If the phone number doesn't start with '0' or the country code, prepend the country code
        return '+' + countryCode + standardizedPhoneNumber;
    }
}

export default formatPhoneNumberWithCountryCode;

