import formatPhoneNumberWithCountryCode from "./formatPhoneNumber";

describe('formatPhoneNumber', () => {
    it('should add country code', () => {
        const res = formatPhoneNumberWithCountryCode('0540001122', '972');
        expect(res).toBe('+972540001122');
    });
});