export interface Error {
    code?: FirebaseErrorCode;
    message?: ErrorMessage | ValidationMessage | InfoMessage | string;
    params?: {
        user?: string;
        device?: string;
        zone?: string;
        partition?: string;
        serialNumber?: string;
    };
}

export enum FirebaseErrorCode {
    DatabasePermissionDenied = 'database/permission-denied',
    AuthNetworkRequestFailed = 'auth/network-request-failed',
    AuthInvalidEmail = 'auth/invalid-email',
    AuthEmailAlreadyInUse = 'auth/email-already-in-use',
    AuthWrongPassword = 'auth/wrong-password',
    AuthInternalError = 'auth/internal-error',
    AuthUserNotFound = 'auth/user-not-found',
    StoreObjectNotFound = 'storage/object-not-found',
    MessagingError = 'messaging/unknown'
}

export enum ErrorMessage {
    DeviceError = 'messages.error.devicePermissionDenied',
    CouldNotSaveSN = `messages.error.couldNotSaveSN`,
    CouldNotSaveScannedSN = 'messages.error.couldNotSaveScannedSN',
    CouldNotSaveReportedDevice = 'messages.error.couldNotSaveReportedDevice',
}

export enum ValidationMessage {
    DeviceLocked = 'messages.validation.deviceLocked',
    UserAlreadyExist = 'messages.validation.userAlreadyExist',
    CannotBeEmpty = 'messages.validation.cannotBeEmpty',
    UnrecognizedDeviceType = 'messages.validation.unrecognizedDeviceType',
    DeviceAlreadyAdded = 'messages.validation.deviceAlreadyAdded',
    HubAlreadyAdded = 'messages.validation.hubAlreadyAdded',
    InvalidSerialNumber = 'messages.validation.invalidSerialNumber',
    SerialNumberAlreadyScanned = 'messages.validation.serialNumberAlreadyScanned'
}

export enum InfoMessage {
    retryZoneLearn = 'messages.retryZoneLearn',
    alreadyExist = 'messages.alreadyExist'
}

export enum VerificationMessage {
    CodeSent = "messages.verification.codeSent",
    CodeSentFailed = 'messages.verification.codeSentFailed',
    PhoneVerified = 'messages.verification.phoneVerified',
    EmailSent = "messages.verification.emailSent",
    EmailSentFailed = "messages.verification.emailSentFailed",
    PleaseVerifyEmail = "messages.verification.pleaseVerifyEmail",
    EmailVerified = "messages.verification.emailVerified"
}
