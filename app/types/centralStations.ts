import {BooleanType} from "./device";

export type CentralStation = {
  account?: string;
  dialNumber?: string;
  enabled?: BooleanType;
  encryptedAES?: number;
  incTimeStamp?: number;
  ipAddr?: string;
  name?: string;
  port?: number;
  pswAES?: string;
}
export type CentralStations = {
  [key: number]: CentralStation;
  eventCloseTime: number;
  retryCount: number;
  retryInterval: number;
}
