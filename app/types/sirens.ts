import {BooleanType} from "./device";

export type Wireless = {
  duration: number;
  enabled: BooleanType;
  sirenID: string;
  sound: number;
}
export type Wired = {
  duration: number;
};

export type WirelessRecord = Record<number, Wireless>;

export type Sirens = {
  wired: Wired;
  wireless: WirelessRecord;
}
