import {BooleanType} from "./device";

export type SirenWireless = {
  id?: any;
  delay: number;
  duration: number;
  enabled: BooleanType;
  sirenID: string;
  sound: number;
}
export type Wired = {
  duration: number;
};

export type WirelessRecord = Record<number, SirenWireless>;

export type Sirens = {
  wired: Wired;
  wireless: WirelessRecord;
}
