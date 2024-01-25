export interface Error {
  code?: ServerErrorCode;
  message: ErrorMessage | ValidationMessage | InfoMessage | string;
  params?: {
    user?: string;
    device?: string;
    zone?: string;
    partition?: string;
    serialNumber?: string;
  };
}

export enum ServerErrorCode {
  databasePermissionDenied = 'database/permission-denied',
  authNetworkRequestFailed = 'auth/network-request-failed'
}

export enum ErrorMessage {
  DeviceError = 'messages.error.devicePermissionDenied',
  CouldNotSaveSN = `messages.error.couldNotSaveSN`,
  CouldNotSaveScannedSN = 'messages.error.couldNotSaveScannedSN',
}

export enum ValidationMessage {
  deviceLocked = 'validation.messages.deviceLocked',
  userAlreadyExist = 'validation.messages.userAlreadyExist',
  cannotBeEmpty = 'validation.messages.cannotBeEmpty',
  unrecognizedDeviceType = 'validation.messages.unrecognizedDeviceType',
  deviceAlreadyExist = 'validation.messages.deviceAlreadyExist',
  invalidSerialNumber = 'validation.messages.invalidSerialNumber'
}

export enum InfoMessage {
  retryZoneLearn = 'messages.retryZoneLearn',
}
